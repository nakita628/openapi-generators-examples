import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypeConfigurationIdentifierSchema } from '../components'

export const actionBatchDescribeTypeConfigurationsHandler = new Hono()
  .get(
    '/#Action=BatchDescribeTypeConfigurations',
    sValidator(
      'query',
      type({
        TypeConfigurationIdentifiers: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TypeConfigurationIdentifierSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: "'BatchDescribeTypeConfigurations'",
        Version: "'2010-05-15'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchDescribeTypeConfigurations',
    sValidator(
      'query',
      type({ Action: "'BatchDescribeTypeConfigurations'", Version: "'2010-05-15'" }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
