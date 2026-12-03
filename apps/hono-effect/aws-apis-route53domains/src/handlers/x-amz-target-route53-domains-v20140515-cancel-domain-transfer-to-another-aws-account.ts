import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CancelDomainTransferToAnotherAwsAccountRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    sValidator(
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
          'x-amz-target': Schema.Literal(
            'Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CancelDomainTransferToAnotherAwsAccountRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
