import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidTimeRangeExceptionSchema,
  LookupEventsResponseSchema,
  LookupEventsRequestSchema,
  InvalidLookupAttributesExceptionSchema,
  InvalidEventCategoryExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
    describeRoute({
      operationId: 'LookupEvents',
      description:
        '<p>Looks up <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-management-events">management events</a> or <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-insights-events">CloudTrail Insights events</a> that are captured by CloudTrail. You can look up events that occurred in a region within the last 90 days. Lookup supports the following attributes for management events:</p> <ul> <li> <p>Amazon Web Services access key</p> </li> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> <li> <p>Read only</p> </li> <li> <p>Resource name</p> </li> <li> <p>Resource type</p> </li> <li> <p>User name</p> </li> </ul> <p>Lookup supports the following attributes for Insights events:</p> <ul> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> </ul> <p>All attributes are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results.</p> <important> <p>The rate of lookup requests is limited to two per second, per account, per region. If this limit is exceeded, a throttling error occurs.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(LookupEventsResponseSchema) } },
        },
        '480': {
          description: 'InvalidLookupAttributesException',
          content: {
            'application/json': { schema: resolver(InvalidLookupAttributesExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidTimeRangeException',
          content: { 'application/json': { schema: resolver(InvalidTimeRangeExceptionSchema) } },
        },
        '482': {
          description: 'InvalidMaxResultsException',
          content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
        },
        '483': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '484': {
          description: 'InvalidEventCategoryException',
          content: {
            'application/json': { schema: resolver(InvalidEventCategoryExceptionSchema) },
          },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '486': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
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
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
        ),
      }),
    ),
    validator('json', LookupEventsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
