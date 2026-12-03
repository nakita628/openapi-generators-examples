import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  describeRoute({
    description: 'Update an existing view.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/views.update',
    },
    operationId: 'views_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  view: {
                    app_id: 'AAD3351BQ',
                    blocks: [
                      {
                        accessory: {
                          action_id: 'button_4',
                          text: { text: 'Click me', type: 'plain_text' },
                          type: 'button',
                        },
                        block_id: 's_block',
                        text: {
                          emoji: true,
                          text: 'I am but an updated modal',
                          type: 'plain_text',
                        },
                        type: 'section',
                      },
                    ],
                    bot_id: 'BADF7A34H',
                    callback_id: 'view_2',
                    clear_on_close: true,
                    close: { emoji: true, text: 'Close', type: 'plain_text' },
                    external_id: '',
                    hash: '1569262015.55b5e41b',
                    id: 'VNM522E2U',
                    notify_on_close: false,
                    previous_view_id: null,
                    private_metadata: '',
                    root_view_id: 'VNN729E3U',
                    state: { values: {} },
                    submit: null,
                    team_id: 'T9M4RL1JM',
                    title: { emoji: true, text: 'Updated Modal', type: 'plain_text' },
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
        description: 'Typical success response includes the updated view payload.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'not_found', ok: false } } },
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
        description: 'Typical error response.',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['views'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        view_id: Schema.optionalKey(Schema.String),
        external_id: Schema.optionalKey(Schema.String),
        view: Schema.optionalKey(Schema.String),
        hash: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
