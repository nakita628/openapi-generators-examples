import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const filesRemoteUpdateHandler = new Hono().post(
  '/files.remote.update',
  describeRoute({
    description: 'Updates an existing remote file.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.remote.update',
    },
    operationId: 'files_remote_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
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
    type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'external_url?': type('string').describe('URL of the remote file.'),
      'file?': type('string').describe('Specify a file by providing its ID.'),
      'filetype?': type('string').describe('type of file'),
      'indexable_file_contents?': type('string').describe(
        'File containing contents that can be used to improve searchability for the remote file.',
      ),
      'preview_image?': type('string').describe(
        'Preview of the document via `multipart/form-data`.',
      ),
      'title?': type('string').describe('Title of the file being shared.'),
      'token?': type('string').describe(
        'Authentication token. Requires scope: `remote_files:write`',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
