import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  describeRoute({
    description: 'Registers a new Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.add',
    },
    operationId: 'calls_add',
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
        created_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
          }),
        ),
        date_start: Schema.optionalKey(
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
            .annotate({ description: 'Call start time in UTC UNIX timestamp format' }),
        ),
        desktop_app_join_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          }),
        ),
        external_display_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
          }),
        ),
        external_unique_id: Schema.String.annotate({
          description:
            'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
        }),
        join_url: Schema.String.annotate({
          description: 'The URL required for a client to join the Call.',
        }),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Call.' })),
        users: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
