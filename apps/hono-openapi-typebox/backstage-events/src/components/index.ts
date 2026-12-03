import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const EventSchema = Type.Object(
  {
    topic: Type.String({ description: 'The topic that the event is published on' }),
    payload: Type.Any({ description: 'The event payload' }),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Object({ name: Type.String(), message: Type.String() }),
    request: Type.Object({ method: Type.String(), url: Type.String() }),
    response: Type.Object({ statusCode: Type.Number() }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const SubscriptionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
  },
}
