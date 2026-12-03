import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('NetworkFirewall_20201112.ListTLSInspectionConfigurations'),
      }),
    ),
    validator('json', ListTLSInspectionConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
