import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  ResendContactReachabilityEmailResponseSchema,
  ResendContactReachabilityEmailRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    describeRoute({
      operationId: 'ResendContactReachabilityEmail',
      description:
        'For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ResendContactReachabilityEmailResponseSchema),
              ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)),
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
          'x-amz-target': Schema.Literal('Route53Domains_v20140515.ResendContactReachabilityEmail'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResendContactReachabilityEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
