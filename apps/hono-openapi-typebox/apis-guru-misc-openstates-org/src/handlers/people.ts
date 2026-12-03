import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HTTPValidationErrorSchema,
  OrgClassificationSchema,
  PersonIncludeSchema,
  PersonListSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const peopleHandler = new Hono().get(
  '/people',
  describeRoute({
    description:
      'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
    operationId: 'people_search_people_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PersonListSchema)) } },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
        description: 'Validation Error',
      },
    },
    summary: 'People Search',
    tags: ['people'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        jurisdiction: Type.Optional(
          Type.String({ description: 'Filter by jurisdiction name or id.' }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Filter by name, case-insensitive match.' }),
        ),
        id: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Filter by id, can be specified multiple times for multiple people.',
            default: [],
          }),
        ),
        org_classification: Type.Optional(OrgClassificationSchema),
        district: Type.Optional(Type.String({ description: 'Filter by district name.' })),
        include: Type.Optional(
          Type.Array(PersonIncludeSchema, {
            description: 'Additional information to include in response.',
            default: [],
          }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        apikey: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
