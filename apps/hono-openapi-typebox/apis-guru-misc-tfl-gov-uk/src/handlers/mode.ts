import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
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

export const modeHandler = new Hono()
  .get(
    '/Mode/ActiveServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'Mode_GetActiveServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
      tags: ['Mode'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Mode/:mode/Arrivals',
    describeRoute({
      deprecated: false,
      operationId: 'Mode_Arrivals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the next arrival predictions for all stops of a given mode',
      tags: ['Mode'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
    (c) => { throw new Error('Not implemented') },
  )
