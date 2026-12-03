import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  describeRoute({
    description: 'Publish a static view for a User.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/views.publish',
    },
    operationId: 'views_publish',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  view: {
                    app_id: 'AA4928AQ',
                    blocks: [
                      {
                        block_id: '2WGp9',
                        text: {
                          text: 'A simple section with some sample sentence.',
                          type: 'mrkdwn',
                          verbatim: false,
                        },
                        type: 'section',
                      },
                    ],
                    bot_id: 'BA13894H',
                    callback_id: 'identify_your_home_tab',
                    clear_on_close: false,
                    close: null,
                    external_id: '',
                    hash: '156772938.1827394',
                    id: 'VMHU10V25',
                    notify_on_close: false,
                    previous_view_id: null,
                    private_metadata: 'Shh it is a secret',
                    root_view_id: 'VMHU10V25',
                    state: { values: {} },
                    submit: null,
                    team_id: 'T8N4K1JN',
                    type: 'home',
                  },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical success response includes the published view payload.',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  error: 'invalid_arguments',
                  ok: false,
                  response_metadata: { messages: ['invalid `user_id`'] },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical error response, before getting to any possible validation errors.',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['views'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        user_id: Schema.String,
        view: Schema.String,
        hash: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
