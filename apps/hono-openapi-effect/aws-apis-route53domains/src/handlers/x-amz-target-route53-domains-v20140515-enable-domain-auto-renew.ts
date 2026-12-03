import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  UnsupportedTLDSchema,
  TLDRulesViolationSchema,
  EnableDomainAutoRenewResponseSchema,
  EnableDomainAutoRenewRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
  describeRoute({
    operationId: 'EnableDomainAutoRenew',
    description:
      '<p>This operation configures Amazon Route 53 to automatically renew the specified domain before the domain registration expires. The cost of renewing your domain registration is billed to your Amazon Web Services account.</p> <p>The period during which you can renew a domain name varies by TLD. For a list of TLDs and their renewal policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains That You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>. Route 53 requires that you renew before the end of the renewal period so we can complete processing before the deadline.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EnableDomainAutoRenewResponseSchema)),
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
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)) },
        },
      },
      '482': {
        description: 'TLDRulesViolation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TLDRulesViolationSchema)),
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.EnableDomainAutoRenew'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(EnableDomainAutoRenewRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
