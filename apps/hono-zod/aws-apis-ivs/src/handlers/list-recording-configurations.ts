import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listRecordingConfigurationsHandler = new Hono().post(
  '/ListRecordingConfigurations',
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
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[a-zA-Z0-9+\/=_-]*$/)
        .min(0)
        .max(1024)
        .meta({
          description:
            'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
