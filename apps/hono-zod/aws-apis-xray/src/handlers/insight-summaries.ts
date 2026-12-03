import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InsightStateSchema } from '../components'

export const insightSummariesHandler = new Hono().post(
  '/InsightSummaries',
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
      States: z
        .array(InsightStateSchema)
        .min(0)
        .max(1)
        .meta({ description: 'The list of insight states. ' })
        .exactOptional(),
      GroupARN: z
        .string()
        .min(1)
        .max(400)
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        })
        .exactOptional(),
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({ description: "The name of the group. Required if the GroupARN isn't provided." })
        .exactOptional(),
      StartTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
        }),
      EndTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
        }),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of results to display.' })
        .exactOptional(),
      NextToken: z
        .string()
        .min(1)
        .max(2000)
        .meta({ description: 'Pagination token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
