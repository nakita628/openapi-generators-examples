import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OkSchema, ErrorSchema } from '../components'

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

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  describeRoute({
    operationId: 'inboxUsername',
    summary: 'Send a private message',
    description: 'Send a private message to another player.\n',
    tags: ['Messaging'],
    security: [{ OAuth2: ['msg:write'] }],
    responses: {
      '200': {
        description: 'The private message has been successfully sent.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OkSchema)),
            examples: {
              default: { $ref: '#/components/examples/messaging-sendPrivateMessage.json' },
            },
          },
        },
      },
      '400': {
        description: 'The sending of the private message has failed.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ username: Type.String({ examples: ['someplayer'] }) })),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({ text: Type.String({ examples: ['Thank you for the game!'] }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
