import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SamplingStrategyNameSchema, NullableDoubleSchema } from '../components'

export const traceSummariesHandler = new Hono().post(
  '/TraceSummaries',
  sValidator('query', z.object({ NextToken: z.string().exactOptional() })),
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
      StartTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The start of the time frame for which to retrieve traces.' }),
      EndTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The end of the time frame for which to retrieve traces.' }),
      TimeRangeType: z
        .enum(['TraceId', 'Event'])
        .meta({
          description:
            'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        })
        .exactOptional(),
      Sampling: z
        .boolean()
        .meta({
          description:
            'Set to <code>true</code> to get summaries for only a subset of available traces.',
        })
        .exactOptional(),
      SamplingStrategy: z
        .object({
          Name: z
            .intersection(
              SamplingStrategyNameSchema,
              z.any().meta({ description: 'The name of a sampling rule.' }),
            )
            .exactOptional(),
          Value: z
            .intersection(
              NullableDoubleSchema,
              z.any().meta({ description: 'The value of a sampling rule.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The name and value of a sampling rule to apply to a trace summary.' })
        .exactOptional(),
      FilterExpression: z
        .string()
        .meta({
          description:
            'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .meta({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
