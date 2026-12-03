import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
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
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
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
    v.partial(
      v.object({
        external_id: v.pipe(v.string(), v.description('Creator defined GUID for the file.')),
        external_url: v.pipe(v.string(), v.description('URL of the remote file.')),
        file: v.pipe(v.string(), v.description('Specify a file by providing its ID.')),
        filetype: v.pipe(v.string(), v.description('type of file')),
        indexable_file_contents: v.pipe(
          v.string(),
          v.description(
            'File containing contents that can be used to improve searchability for the remote file.',
          ),
        ),
        preview_image: v.pipe(
          v.string(),
          v.description('Preview of the document via `multipart/form-data`.'),
        ),
        title: v.pipe(v.string(), v.description('Title of the file being shared.')),
        token: v.pipe(
          v.string(),
          v.description('Authentication token. Requires scope: `remote_files:write`'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
