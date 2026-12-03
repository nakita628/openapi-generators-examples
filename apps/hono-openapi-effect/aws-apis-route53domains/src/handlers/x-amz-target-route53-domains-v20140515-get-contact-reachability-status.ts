import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  GetContactReachabilityStatusResponseSchema,
  GetContactReachabilityStatusRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
  describeRoute({
    operationId: 'GetContactReachabilityStatus',
    description:
      '<p>For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded.</p> <p>If you want us to resend the email, use the <code>ResendContactReachabilityEmail</code> operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetContactReachabilityStatusResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'OperationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationLimitExceededSchema)),
          },
        },
      },
      '482': {
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)) },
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.GetContactReachabilityStatus'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetContactReachabilityStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
