import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  NoAvailableConfigurationRecorderExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ResourceNotDiscoveredExceptionSchema,
  GetResourceConfigHistoryResponseSchema,
  GetResourceConfigHistoryRequestSchema,
  InvalidTimeRangeExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
  describeRoute({
    operationId: 'GetResourceConfigHistory',
    description:
      '<p>Returns a list of <code>ConfigurationItems</code> for the specified resource. The list contains details about each state of the resource during the specified time interval. If you specified a retention period to retain your <code>ConfigurationItems</code> between a minimum of 30 days and a maximum of 7 years (2557 days), Config returns the <code>ConfigurationItems</code> for the specified retention period. </p> <p>The response is paginated. By default, Config returns a limit of 10 configuration items per page. You can customize this number with the <code>limit</code> parameter. The response includes a <code>nextToken</code> string. To get the next page of results, run the request again and specify the string for the <code>nextToken</code> parameter.</p> <note> <p>Each call to the API is limited to span a duration of seven days. It is likely that the number of records returned is smaller than the specified <code>limit</code>. In such cases, you can make another call, using the <code>nextToken</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetResourceConfigHistoryResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidTimeRangeException',
        content: { 'application/json': { schema: resolver(InvalidTimeRangeExceptionSchema) } },
      },
      '482': {
        description: 'InvalidLimitException',
        content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '484': {
        description: 'NoAvailableConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoAvailableConfigurationRecorderExceptionSchema) },
        },
      },
      '485': {
        description: 'ResourceNotDiscoveredException',
        content: { 'application/json': { schema: resolver(ResourceNotDiscoveredExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ limit: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('StarlingDoveService.GetResourceConfigHistory'),
    }),
  ),
  validator('json', GetResourceConfigHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
