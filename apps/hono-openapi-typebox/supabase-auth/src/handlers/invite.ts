import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchemaSchema, UserSchemaSchema, BadRequestResponseResponse } from '../components'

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

export const inviteHandler = new Hono().post(
  '/invite',
  describeRoute({
    summary: 'Invite a user by email.',
    description:
      'Sends an invitation email which contains a link that allows the user to sign-in.\n',
    tags: ['admin'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'An invitation has been sent to the user.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchemaSchema)) } },
      },
      '400': BadRequestResponseResponse,
      '422': {
        description: 'User already exists and has confirmed their address.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(Type.Object({ email: Type.String(), data: Type.Optional(Type.Object({})) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
