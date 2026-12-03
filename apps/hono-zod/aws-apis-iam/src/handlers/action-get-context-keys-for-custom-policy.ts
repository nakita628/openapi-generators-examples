import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PolicyDocumentTypeSchema } from '../components'

export const actionGetContextKeysForCustomPolicyHandler = new Hono()
  .get(
    '/#Action=GetContextKeysForCustomPolicy',
    sValidator(
      'query',
      z.object({
        PolicyInputList: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PolicyDocumentTypeSchema),
        ),
        Action: z.literal('GetContextKeysForCustomPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetContextKeysForCustomPolicy',
    sValidator(
      'query',
      z.object({
        Action: z.literal('GetContextKeysForCustomPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
