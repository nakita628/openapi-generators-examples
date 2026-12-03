import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const filesRemoteInfoHandler = new Hono().get(
  '/files.remote.info',
  describeRoute({
    description: 'Retrieve information about a remote file added to Slack',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.remote.info',
    },
    operationId: 'files_remote_info',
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
    security: [{ slackAuth: ['remote_files:read'] }],
    tags: ['files.remote', 'files'],
  }),
  validator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      file: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
