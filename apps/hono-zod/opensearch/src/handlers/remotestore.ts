import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CommonDurationSchema } from '../components'

export const remotestoreHandler = new Hono().post(
  '/_remotestore/_restore',
  sValidator(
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
  sValidator(
    'json',
    z
      .object({ indices: z.array(z.string()) })
      .meta({ description: 'Comma-separated list of index IDs' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
