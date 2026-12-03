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
        description: 'Typical error response, before getting to any possible validation errors.',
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
