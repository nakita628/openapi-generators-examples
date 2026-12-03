import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, GameHighScoreSchema } from '../components'

export const getGameHighScoresHandler = new Hono().post(
  '/getGameHighScores',
  describeRoute({
    description:
      'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. On success, returns an *Array* of [GameHighScore](https://core.telegram.org/bots/api/#gamehighscore) objects.\n\nThis method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and his neighbors are not among them. Please note that this behavior is subject to change.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getgamehighscores' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Array(GameHighScoreSchema),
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
        chat_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
          }),
        ),
        inline_message_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          }),
        ),
        message_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
          }),
        ),
        user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Target user id' }),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        chat_id: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
            }),
        ),
        inline_message_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          }),
        ),
        message_id: Schema.optionalKey(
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
            .check(Schema.isInt())
            .annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
            }),
        ),
        user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Target user id' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
