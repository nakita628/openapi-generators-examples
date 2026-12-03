import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AmazonIdSchema, AppServerPrivateKeySchema, TagSchema } from '../components'

export const partnerAccountsHandler = new Hono()
  .get(
    '/partner-accounts',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner-accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Sidewalk: Type.Object(
          {
            AmazonId: Type.Optional(
              Type.Intersect([
                AmazonIdSchema,
                Type.Any({ description: 'The Sidewalk Amazon ID.' }),
              ]),
            ),
            AppServerPrivateKey: Type.Optional(
              Type.Intersect([
                AppServerPrivateKeySchema,
                Type.Any({ description: 'The Sidewalk application server private key.' }),
              ]),
            ),
          },
          { description: 'Information about a Sidewalk account.' },
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner-accounts/:PartnerAccountId#partnerType',
    tbValidator('param', Type.Object({ PartnerAccountId: Type.String({ maxLength: 256 }) })),
    tbValidator('query', Type.Object({ partnerType: Type.Literal('Sidewalk') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/partner-accounts/:PartnerAccountId#partnerType',
    tbValidator('param', Type.Object({ PartnerAccountId: Type.String({ maxLength: 256 }) })),
    tbValidator('query', Type.Object({ partnerType: Type.Literal('Sidewalk') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/partner-accounts/:PartnerAccountId#partnerType',
    tbValidator('param', Type.Object({ PartnerAccountId: Type.String({ maxLength: 256 }) })),
    tbValidator('query', Type.Object({ partnerType: Type.Literal('Sidewalk') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Sidewalk: Type.Object(
          {
            AppServerPrivateKey: Type.Optional(
              Type.Intersect([
                AppServerPrivateKeySchema,
                Type.Any({ description: 'The new Sidewalk application server private key.' }),
              ]),
            ),
          },
          { description: 'Sidewalk update.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
