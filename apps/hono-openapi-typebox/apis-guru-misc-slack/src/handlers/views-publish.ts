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
    toStandardSchemaV1(
      Type.Object({
        user_id: Type.String(),
        view: Type.String(),
        hash: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
