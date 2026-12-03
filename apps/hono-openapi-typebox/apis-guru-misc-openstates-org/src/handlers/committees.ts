import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CommitteeSchema,
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  HTTPValidationErrorSchema,
  OrgClassificationSchema,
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

export const committeesHandler = new Hono()
  .get(
    '/committees',
    describeRoute({
      operationId: 'committee_list_committees_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommitteeListSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Committee List',
      tags: ['committees'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          jurisdiction: Type.Optional(
            Type.String({ description: 'Filter by jurisdiction name or ID.' }),
          ),
          classification: Type.Optional(CommitteeClassificationSchema),
          parent: Type.Optional(
            Type.String({ description: 'ocd-organization ID of parent committee.' }),
          ),
          chamber: Type.Optional(OrgClassificationSchema),
          include: Type.Optional(
            Type.Array(CommitteeIncludeSchema, {
              description: 'Additional includes for the Committee response.',
              default: [],
            }),
          ),
          apikey: Type.Optional(Type.String()),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committees/:committee_id',
    describeRoute({
      description: 'Get details on a single committee by ID.',
      operationId: 'committee_detail_committees__committee_id__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CommitteeSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Committee Detail',
      tags: ['committees'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ committee_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(
            Type.Array(CommitteeIncludeSchema, {
              description: 'Additional includes for the Committee response.',
              default: [],
            }),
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
