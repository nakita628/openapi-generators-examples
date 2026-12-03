import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorSchema, FacilitiesIdsResponseSchema, GenericErrorSchema } from '../components'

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

export const idsHandler = new Hono().get(
  '/ids',
  describeRoute({
    description: 'Retrieves all available facility IDs only',
    operationId: 'getFacilityIds',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FacilitiesIdsResponseSchema)) },
        },
        description: 'Success',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Missing API token',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Invalid API token',
      },
      '406': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
        description: 'Requested format unacceptable',
      },
      '429': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
        description: 'API rate limit exceeded',
      },
    },
    security: [{ apikey: [] }],
    summary: 'Bulk download of all facility IDs',
    tags: ['facilities'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('health'),
            Type.Literal('cemetery'),
            Type.Literal('benefits'),
            Type.Literal('vet_center'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
