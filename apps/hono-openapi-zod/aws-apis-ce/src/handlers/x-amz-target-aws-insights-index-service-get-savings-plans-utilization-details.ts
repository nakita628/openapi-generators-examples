import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DataUnavailableExceptionSchema,
  GetSavingsPlansUtilizationDetailsResponseSchema,
  GetSavingsPlansUtilizationDetailsRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    describeRoute({
      operationId: 'GetSavingsPlansUtilizationDetails',
      description:
        "<p>Retrieves attribute data along with aggregate utilization and savings data for a given time period. This doesn't support granular or grouped data (daily/monthly) in response. You can't retrieve data by dates in a single response similar to <code>GetSavingsPlanUtilization</code>, but you have the option to make multiple calls to <code>GetSavingsPlanUtilizationDetails</code> by providing individual dates. You can use <code>GetDimensionValues</code> in <code>SAVINGS_PLANS</code> to determine the possible dimension values.</p> <note> <p> <code>GetSavingsPlanUtilizationDetails</code> internally groups data by <code>SavingsPlansArn</code>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetSavingsPlansUtilizationDetailsResponseSchema),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'DataUnavailableException',
          content: { 'application/json': { schema: resolver(DataUnavailableExceptionSchema) } },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
        'x-amz-target': z.literal('AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'),
      }),
    ),
    validator('json', GetSavingsPlansUtilizationDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
