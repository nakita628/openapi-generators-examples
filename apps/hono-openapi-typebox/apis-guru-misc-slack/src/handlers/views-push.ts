import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const viewsPushHandler = new Hono().get(
  '/views.push',
  describeRoute({
    description: 'Push a view onto the stack of a root view.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/views.push',
    },
    operationId: 'views_push',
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
                        block_id: 'edit_details',
                        element: { action_id: 'detail_input', type: 'plain_text_input' },
                        label: { text: 'Edit details', type: 'plain_text' },
                        type: 'input',
                      },
                    ],
                    bot_id: 'BADF7A34H',
                    callback_id: 'view_4',
                    clear_on_close: true,
                    close: { emoji: true, text: 'Back', type: 'plain_text' },
                    external_id: '',
                    hash: '1569362015.55b5e41b',
                    id: 'VNM522E2U',
                    notify_on_close: false,
                    previous_view_id: null,
                    private_metadata: '',
                    root_view_id: 'VNN729E3U',
                    state: { values: {} },
                    submit: { emoji: true, text: 'Save', type: 'plain_text' },
                    team_id: 'T9M4RL1JM',
                    title: { emoji: true, text: 'Pushed Modal', type: 'plain_text' },
                    type: 'modal',
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response includes the pushed view payload.',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  error: 'invalid_arguments',
                  ok: false,
                  response_metadata: { messages: ['missing required field: title'] },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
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
    toStandardSchemaV1(Type.Object({ trigger_id: Type.String(), view: Type.String() })),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
