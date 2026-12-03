import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionModifyInstancePlacementHandler = new Hono()
  .get(
    '/#Action=ModifyInstancePlacement',
    sValidator(
      'query',
      type({
        'Affinity?': "'default' | 'host'",
        'GroupName?': 'string',
        'HostId?': 'string',
        InstanceId: 'string',
        'Tenancy?': "'dedicated' | 'host'",
        'PartitionNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'HostResourceGroupArn?': 'string',
        'GroupId?': 'string',
        Action: "'ModifyInstancePlacement'",
        Version: "'2016-11-15'",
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
    '/#Action=ModifyInstancePlacement',
    sValidator('query', type({ Action: "'ModifyInstancePlacement'", Version: "'2016-11-15'" })),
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
