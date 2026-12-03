import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    sValidator(
      'query',
      v.object({ uri: v.optional(v.string(), ''), 'api-version': v.optional(v.string(), '1.0') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Home',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/Images/:guid',
    sValidator('param', v.object({ guid: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    sValidator('param', v.object({ newsletterKey: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    sValidator('param', v.object({ newsletterKey: v.string(), editionKey: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    sValidator(
      'param',
      v.object({ newsletterKey: v.string(), editionKey: v.string(), articleKey: v.string() }),
    ),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    sValidator(
      'query',
      v.object({
        postKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    sValidator('param', v.object({ indexKind: v.string(), indexKey: v.string() })),
    sValidator(
      'query',
      v.object({
        postKind: v.optional(v.string(), ''),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:reference',
    sValidator('param', v.object({ reference: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    sValidator('param', v.object({ indexKind: v.string(), indexKey: v.string() })),
    sValidator(
      'query',
      v.object({
        postKind: v.optional(v.string(), ''),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    sValidator('param', v.object({ mediaType: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.object({ 'api-version': v.optional(v.string(), '1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
