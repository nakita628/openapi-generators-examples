import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionRevokeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeCacheSecurityGroupIngress',
    sValidator(
      'query',
      type({
        CacheSecurityGroupName: 'string',
        EC2SecurityGroupName: 'string',
        EC2SecurityGroupOwnerId: 'string',
        Action: "'RevokeCacheSecurityGroupIngress'",
        Version: "'2015-02-02'",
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
    '/#Action=RevokeCacheSecurityGroupIngress',
    sValidator(
      'query',
      type({ Action: "'RevokeCacheSecurityGroupIngress'", Version: "'2015-02-02'" }),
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
