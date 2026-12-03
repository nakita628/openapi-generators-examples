import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AmazonIdSchema, AppServerPrivateKeySchema, TagSchema } from '../components'

export const partnerAccountsHandler = new Hono()
  .get(
    '/partner-accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        }),
      ),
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
    '/partner-accounts',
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
    sValidator(
      'json',
      v.object({
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              AmazonId: v.intersect([
                AmazonIdSchema,
                v.pipe(v.any(), v.description('The Sidewalk Amazon ID.')),
              ]),
              AppServerPrivateKey: v.intersect([
                AppServerPrivateKeySchema,
                v.pipe(v.any(), v.description('The Sidewalk application server private key.')),
              ]),
            }),
          ),
          v.description('Information about a Sidewalk account.'),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner-accounts/:PartnerAccountId#partnerType',
    sValidator('param', v.object({ PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator('query', v.object({ partnerType: v.literal('Sidewalk') })),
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
  .delete(
    '/partner-accounts/:PartnerAccountId#partnerType',
    sValidator('param', v.object({ PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator('query', v.object({ partnerType: v.literal('Sidewalk') })),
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
  .patch(
    '/partner-accounts/:PartnerAccountId#partnerType',
    sValidator('param', v.object({ PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator('query', v.object({ partnerType: v.literal('Sidewalk') })),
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
    sValidator(
      'json',
      v.object({
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              AppServerPrivateKey: v.intersect([
                AppServerPrivateKeySchema,
                v.pipe(v.any(), v.description('The new Sidewalk application server private key.')),
              ]),
            }),
          ),
          v.description('Sidewalk update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
