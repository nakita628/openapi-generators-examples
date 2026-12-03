import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      file: z.string().meta({ description: 'Specify a file by providing its ID.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
