import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidOperationExceptionSchema,
  DeleteTLSInspectionConfigurationResponseSchema,
  DeleteTLSInspectionConfigurationRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112DeleteTlsInspectionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    describeRoute({
      operationId: 'DeleteTLSInspectionConfiguration',
      description: 'Deletes the specified <a>TLSInspectionConfiguration</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DeleteTLSInspectionConfigurationResponseSchema),
            },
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
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidOperationException',
          content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
        'x-amz-target': v.literal('NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'),
      }),
    ),
    validator('json', DeleteTLSInspectionConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
