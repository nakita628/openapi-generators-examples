import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ParameterNameValueSchema } from '../components'

export const actionModifyCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheParameterGroup',
    sValidator(
      'query',
      v.object({
        CacheParameterGroupName: v.string(),
        ParameterNameValues: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ParameterNameValueSchema, v.any()])),
        ),
        Action: v.literal('ModifyCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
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
    '/#Action=ModifyCacheParameterGroup',
    sValidator(
      'query',
      v.object({
        Action: v.literal('ModifyCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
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
