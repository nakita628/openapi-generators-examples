import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListNotificationRulesFilterSchema } from '../components'

export const listNotificationRulesHandler = new Hono().post(
  '/listNotificationRules',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      Filters: z
        .array(ListNotificationRulesFilterSchema)
        .meta({
          description:
            '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/^[\w\/+=]+$/)
        .meta({
          description:
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
