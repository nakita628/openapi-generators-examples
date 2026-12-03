import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionUpdateSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=UpdateSSHPublicKey',
    sValidator(
      'query',
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        SSHPublicKeyId: v.pipe(
          v.string(),
          v.regex(/[\w]+/),
          v.minCodePoints(20),
          v.maxCodePoints(128),
        ),
        Status: v.picklist(['Active', 'Inactive']),
        Action: v.literal('UpdateSSHPublicKey'),
        Version: v.literal('2010-05-08'),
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
    '/#Action=UpdateSSHPublicKey',
    sValidator(
      'query',
      v.object({ Action: v.literal('UpdateSSHPublicKey'), Version: v.literal('2010-05-08') }),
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
