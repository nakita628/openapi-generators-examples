import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookSubscriptionRequestSchema } from '../components'

export const metaHandler = new Hono()
  .get(
    '/meta/network-origins/2026-09/ip-ranges',
    sValidator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', enum: ['INGRESS', 'EGRESS'], examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          service: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: {
                  type: 'string',
                  enum: ['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'],
                  examples: [null],
                },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/simple',
    sValidator(
      'query',
      v.partial(
        v.object({
          direction: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', enum: ['INGRESS', 'EGRESS'], examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
          service: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: {
                  type: 'string',
                  enum: ['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'],
                  examples: [null],
                },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', WebhookSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        'subscription-id': v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id/test',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        'subscription-id': v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
