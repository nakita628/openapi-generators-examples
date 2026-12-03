import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AmazonIdSchema, AppServerPrivateKeySchema, TagSchema } from '../components'

export const partnerAccountsHandler = new Hono()
  .get(
    '/partner-accounts',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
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
    '/partner-accounts',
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
    sValidator(
      'json',
      z.object({
        Sidewalk: z
          .object({
            AmazonId: z
              .intersection(
                AmazonIdSchema,
                z.any().meta({ description: 'The Sidewalk Amazon ID.' }),
              )
              .exactOptional(),
            AppServerPrivateKey: z
              .intersection(
                AppServerPrivateKeySchema,
                z.any().meta({ description: 'The Sidewalk application server private key.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a Sidewalk account.' }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner-accounts/:PartnerAccountId#partnerType',
    sValidator('param', z.object({ PartnerAccountId: z.string().max(256) })),
    sValidator('query', z.object({ partnerType: z.literal('Sidewalk') })),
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
  .delete(
    '/partner-accounts/:PartnerAccountId#partnerType',
    sValidator('param', z.object({ PartnerAccountId: z.string().max(256) })),
    sValidator('query', z.object({ partnerType: z.literal('Sidewalk') })),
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
  .patch(
    '/partner-accounts/:PartnerAccountId#partnerType',
    sValidator('param', z.object({ PartnerAccountId: z.string().max(256) })),
    sValidator('query', z.object({ partnerType: z.literal('Sidewalk') })),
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
    sValidator(
      'json',
      z.object({
        Sidewalk: z
          .object({
            AppServerPrivateKey: z
              .intersection(
                AppServerPrivateKeySchema,
                z.any().meta({ description: 'The new Sidewalk application server private key.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Sidewalk update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
