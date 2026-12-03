import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionRevokeDbSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeDBSecurityGroupIngress',
    sValidator(
      'query',
      type({
        DBSecurityGroupName: 'string',
        'CIDRIP?': 'string',
        'EC2SecurityGroupName?': 'string',
        'EC2SecurityGroupId?': 'string',
        'EC2SecurityGroupOwnerId?': 'string',
        Action: "'RevokeDBSecurityGroupIngress'",
        Version: "'2014-10-31'",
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
    '/#Action=RevokeDBSecurityGroupIngress',
    sValidator(
      'query',
      type({ Action: "'RevokeDBSecurityGroupIngress'", Version: "'2014-10-31'" }),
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
