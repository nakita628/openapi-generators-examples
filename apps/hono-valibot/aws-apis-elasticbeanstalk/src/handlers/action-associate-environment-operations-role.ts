import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionAssociateEnvironmentOperationsRoleHandler = new Hono()
  .get(
    '/#Action=AssociateEnvironmentOperationsRole',
    sValidator(
      'query',
      v.object({
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        OperationsRole: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        Action: v.literal('AssociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AssociateEnvironmentOperationsRole',
    sValidator(
      'query',
      v.object({
        Action: v.literal('AssociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
