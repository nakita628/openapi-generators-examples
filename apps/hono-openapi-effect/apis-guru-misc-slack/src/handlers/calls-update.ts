import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  describeRoute({
    description: 'Updates information about a Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.update',
    },
    operationId: 'calls_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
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
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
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
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['calls:write'] }],
    tags: ['calls'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        desktop_app_join_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          }),
        ),
        id: Schema.String.annotate({
          description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
        }),
        join_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL required for a client to join the Call.',
          }),
        ),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Call.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
