import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const viewsOpenHandler = new Hono().get(
  '/views.open',
  describeRoute({
    description: 'Open a view for a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/views.open',
    },
    operationId: 'views_open',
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
                        block_id: 'a_block_id',
                        element: { action_id: 'an_action_id', type: 'plain_text_input' },
                        label: { emoji: true, text: 'A simple label', type: 'plain_text' },
                        optional: false,
                        type: 'input',
                      },
                    ],
                    bot_id: 'BA13894H',
                    callback_id: 'identify_your_modals',
                    clear_on_close: false,
                    external_id: '',
                    hash: '156772938.1827394',
                    id: 'VMHU10V25',
                    notify_on_close: false,
                    private_metadata: 'Shh it is a secret',
                    root_view_id: 'VMHU10V25',
                    state: { values: {} },
                    submit: { text: 'Create', type: 'plain_text' },
                    team_id: 'T8N4K1JN',
                    title: { text: 'Quite a plain modal', type: 'plain_text' },
                    type: 'modal',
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
        description: 'Typical success response includes the opened view payload.',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  error: 'invalid_arguments',
                  ok: false,
                  response_metadata: { messages: ['invalid `trigger_id`'] },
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
    Schema.toStandardSchemaV1(Schema.Struct({ trigger_id: Schema.String, view: Schema.String })),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
