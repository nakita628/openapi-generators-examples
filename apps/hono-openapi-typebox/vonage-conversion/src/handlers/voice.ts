import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    description:
      'Send a Conversion API request with information about the Call or Text-To-Speech identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
    operationId: 'voiceConversion',
    responses: {
      '200': { description: 'OK' },
      '401': { description: 'Wrong credentials' },
      '402': { description: 'Conversion has not been enabled for your account' },
      '420': { description: 'Invalid parameters' },
      '423': { description: 'Invalid parameters' },
    },
    summary: 'Tell Nexmo if your voice call was successful',
    tags: ['Voice Conversion'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'message-id': Type.String(),
        delivered: Type.Union([
          Type.Literal(true),
          Type.Literal(false),
          Type.Literal(0),
          Type.Literal(1),
        ]),
        timestamp: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
