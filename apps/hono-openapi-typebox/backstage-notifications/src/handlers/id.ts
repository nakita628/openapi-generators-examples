import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NotificationSchema, ErrorResponseResponse } from '../components'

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

export const idHandler = new Hono().get(
  '/:id',
  describeRoute({
    operationId: 'GetNotificationLegacy',
    deprecated: true,
    description: 'Deprecated alias for `GET /notifications/{id}`.',
    responses: {
      '200': {
        description: 'The requested notification.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotificationSchema)) },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
