import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ListTLSInspectionConfigurationsResponseSchema,
  ListTLSInspectionConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112ListTlsInspectionConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    describeRoute({
      operationId: 'ListTLSInspectionConfigurations',
      description:
        'Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListTLSInspectionConfigurationsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
        'x-amz-target': z.literal('NetworkFirewall_20201112.ListTLSInspectionConfigurations'),
      }),
    ),
    validator('json', ListTLSInspectionConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
