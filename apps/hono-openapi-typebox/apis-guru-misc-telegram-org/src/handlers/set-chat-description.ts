import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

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

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  describeRoute({
    description:
      'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setchatdescription' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Optional(Type.Boolean({ default: true })),
                  result: Type.Optional(Type.Boolean({ default: true })),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        chat_id: Type.Union([Type.Integer(), Type.String()], {
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        description: Type.Optional(
          Type.String({ description: 'New chat description, 0-255 characters' }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        chat_id: Type.Union(
          [
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ],
          {
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          },
        ),
        description: Type.Optional(
          Type.String({ description: 'New chat description, 0-255 characters' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
