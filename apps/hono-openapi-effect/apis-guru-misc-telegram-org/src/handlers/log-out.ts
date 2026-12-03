import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema } from '../components'

export const logOutHandler = new Hono().post(
  '/logOut',
  describeRoute({
    description:
      'Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally, otherwise there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log in back to the cloud Bot API server for 10 minutes. Returns *True* on success. Requires no parameters.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#logout' },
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
  (c) => { throw new Error('Not implemented') },
)
