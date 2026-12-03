import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListSharedReportGroupsInputSchema } from '../components'

export const xAmzTargetCodeBuild20161006ListSharedReportGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ListSharedReportGroups',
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
      'x-amz-target': z.literal('CodeBuild_20161006.ListSharedReportGroups'),
    }),
  ),
  sValidator('json', ListSharedReportGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
