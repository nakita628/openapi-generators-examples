import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebhookSubscriptionRequestSchema } from '../components'

export const metaHandler = new Hono()
  .get(
    '/meta/network-origins/2026-09/ip-ranges',
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('INGRESS'), Type.Literal('EGRESS')], { examples: [null] }),
            { examples: [null] },
          ),
        ),
        service: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('EMAIL'),
                Type.Literal('API'),
                Type.Literal('DNS'),
                Type.Literal('WEB_SCRAPING'),
                Type.Literal('TEST_SERVICE'),
              ],
              { examples: [null] },
            ),
            { examples: [null] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/simple',
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('INGRESS'), Type.Literal('EGRESS')], { examples: [null] }),
            { examples: [null] },
          ),
        ),
        service: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('EMAIL'),
                Type.Literal('API'),
                Type.Literal('DNS'),
                Type.Literal('WEB_SCRAPING'),
                Type.Literal('TEST_SERVICE'),
              ],
              { examples: [null] },
            ),
            { examples: [null] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WebhookSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'subscription-id': Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: [null], pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id/test',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'subscription-id': Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ examples: [null], pattern: '^-?\\d+$' }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
