import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AssociateDelegationSignerToDomainRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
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
            'Route53Domains_v20140515.AssociateDelegationSignerToDomain',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssociateDelegationSignerToDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
