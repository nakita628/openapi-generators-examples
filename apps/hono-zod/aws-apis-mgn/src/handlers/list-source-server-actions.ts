import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ActionIDsSchema } from '../components'

export const listSourceServerActionsHandler = new Hono().post(
  '/ListSourceServerActions',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      filters: z
        .object({
          actionIDs: z
            .intersection(
              ActionIDsSchema,
              z
                .any()
                .meta({
                  description:
                    'Action IDs to filter source server post migration custom actions by.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Source server post migration custom action filters.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'Maximum amount of items to return when listing source server post migration custom actions.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description:
            'Next token to use when listing source server post migration custom actions.',
        })
        .exactOptional(),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Source server ID.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
