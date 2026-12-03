import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetInsightEventsResultSchema,
} from '../components'

export const insightEventsHandler = new Hono().post(
  '/InsightEvents',
  describeRoute({
    operationId: 'GetInsightEvents',
    description:
      "X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetInsightEventsResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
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
  validator(
    'json',
    z.object({
      InsightId: z
        .string()
        .regex(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        )
        .meta({
          description:
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        }),
      MaxResults: z
        .int()
        .min(1)
        .max(50)
        .meta({ description: 'Used to retrieve at most the specified value of events.' })
        .exactOptional(),
      NextToken: z
        .string()
        .min(1)
        .max(2000)
        .meta({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
