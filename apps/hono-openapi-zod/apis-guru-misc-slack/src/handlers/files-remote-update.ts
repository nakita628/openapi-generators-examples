import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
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
    z.object({
      external_id: z
        .string()
        .meta({ description: 'Creator defined GUID for the file.' })
        .exactOptional(),
      external_url: z.string().meta({ description: 'URL of the remote file.' }).exactOptional(),
      file: z.string().meta({ description: 'Specify a file by providing its ID.' }).exactOptional(),
      filetype: z.string().meta({ description: 'type of file' }).exactOptional(),
      indexable_file_contents: z
        .string()
        .meta({
          description:
            'File containing contents that can be used to improve searchability for the remote file.',
        })
        .exactOptional(),
      preview_image: z
        .string()
        .meta({ description: 'Preview of the document via `multipart/form-data`.' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the file being shared.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
