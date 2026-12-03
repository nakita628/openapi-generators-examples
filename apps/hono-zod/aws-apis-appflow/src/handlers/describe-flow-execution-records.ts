import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeFlowExecutionRecordsHandler = new Hono().post(
  '/describe-flow-execution-records',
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
      flowName: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
      maxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/\S+/)
        .max(2048)
        .meta({ description: ' The pagination token for the next page of data. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
