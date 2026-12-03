import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegisterEventTopicRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416RegisterEventTopicHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic',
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
      'x-amz-target': z.literal('DirectoryService_20150416.RegisterEventTopic'),
    }),
  ),
  sValidator('json', RegisterEventTopicRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
