import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: '',
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'New chat description, 0-255 characters' }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          Schema.String,
        ]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'New chat description, 0-255 characters' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
