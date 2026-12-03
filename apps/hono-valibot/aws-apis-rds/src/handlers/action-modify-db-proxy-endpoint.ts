import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const actionModifyDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyEndpoint',
    sValidator(
      'query',
      v.object({
        DBProxyEndpointName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        NewDBProxyEndpointName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Action: v.literal('ModifyDBProxyEndpoint'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=ModifyDBProxyEndpoint',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyDBProxyEndpoint'), Version: v.literal('2014-10-31') }),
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
