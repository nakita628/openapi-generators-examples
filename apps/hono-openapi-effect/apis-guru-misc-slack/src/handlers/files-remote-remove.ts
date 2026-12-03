import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  describeRoute({
    description: 'Remove a remote file.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.remote.remove',
    },
    operationId: 'files_remote_remove',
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
    security: [{ slackAuth: ['remote_files:write'] }],
    tags: ['files.remote', 'files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        external_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Creator defined GUID for the file.' }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({ description: 'Specify a file by providing its ID.' }),
        ),
        token: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Authentication token. Requires scope: `remote_files:write`',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
