import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, ClientIDTypeSchema, ThumbprintTypeSchema } from '../components'

export const actionCreateOpenIdConnectProviderHandler = new Hono()
  .get(
    '/#Action=CreateOpenIDConnectProvider',
    sValidator(
      'query',
      z.object({
        Url: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'Contains a URL that specifies the endpoint for an OpenID Connect provider.',
          }),
        ClientIDList: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClientIDTypeSchema),
          )
          .exactOptional(),
        ThumbprintList: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ThumbprintTypeSchema),
          )
          .meta({
            description: 'Contains a list of thumbprints of identity provider server certificates.',
          }),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).max(50),
          )
          .exactOptional(),
        Action: z.literal('CreateOpenIDConnectProvider'),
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
    '/#Action=CreateOpenIDConnectProvider',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateOpenIDConnectProvider'),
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
