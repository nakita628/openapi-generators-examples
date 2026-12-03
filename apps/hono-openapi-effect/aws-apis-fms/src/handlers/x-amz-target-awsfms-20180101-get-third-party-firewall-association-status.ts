import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetThirdPartyFirewallAssociationStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GetThirdPartyFirewallAssociationStatusRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
