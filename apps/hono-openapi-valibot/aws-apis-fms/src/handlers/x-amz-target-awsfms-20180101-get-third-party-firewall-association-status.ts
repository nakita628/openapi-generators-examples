import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetThirdPartyFirewallAssociationStatusResponseSchema,
  GetThirdPartyFirewallAssociationStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetThirdPartyFirewallAssociationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    describeRoute({
      operationId: 'GetThirdPartyFirewallAssociationStatus',
      description:
        'The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetThirdPartyFirewallAssociationStatusResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidOperationException',
          content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
        'x-amz-target': v.literal('AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'),
      }),
    ),
    validator('json', GetThirdPartyFirewallAssociationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
