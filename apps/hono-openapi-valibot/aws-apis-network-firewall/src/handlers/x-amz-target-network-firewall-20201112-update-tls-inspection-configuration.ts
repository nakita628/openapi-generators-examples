import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  UpdateTLSInspectionConfigurationResponseSchema,
  UpdateTLSInspectionConfigurationRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateTlsInspectionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    describeRoute({
      operationId: 'UpdateTLSInspectionConfiguration',
      description:
        '<p>Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by reference in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. </p> <p>To update a TLS inspection configuration, first call <a>DescribeTLSInspectionConfiguration</a> to retrieve the current <a>TLSInspectionConfiguration</a> object, update the object as needed, and then provide the updated object to this call. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateTLSInspectionConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '484': {
          description: 'InvalidTokenException',
          content: { 'application/json': { schema: resolver(InvalidTokenExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': v.literal('NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'),
      }),
    ),
    validator('json', UpdateTLSInspectionConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
