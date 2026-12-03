import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ModerationUserDetailsSchema,
  _401Response,
  _404Response,
  DefaultResponse,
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

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  describeRoute({
    summary: "Get a user's details",
    operationId: 'GetUserDetails',
    tags: ['Chat'],
    responses: {
      '200': {
        description: 'User information',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ModerationUserDetailsSchema)) },
        },
      },
      '401': _401Response,
      '404': _404Response,
      default: DefaultResponse,
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
  validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
