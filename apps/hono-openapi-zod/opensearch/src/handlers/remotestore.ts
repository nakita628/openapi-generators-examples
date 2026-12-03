import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommonDurationSchema, RemoteStoreRestore200Response } from '../components'

export const remotestoreHandler = new Hono().post(
  '/_remotestore/_restore',
  describeRoute({
    operationId: 'remote_store.restore.0',
    description: 'Restores from remote store.',
    externalDocs: {
      url: 'https://opensearch.org/docs/latest/opensearch/remote/#restoring-from-a-backup',
    },
    responses: { '200': RemoteStoreRestore200Response },
  }),
  validator(
    'query',
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
    }),
  ),
  validator(
    'json',
    z
      .object({ indices: z.array(z.string()) })
      .meta({ description: 'Comma-separated list of index IDs' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
