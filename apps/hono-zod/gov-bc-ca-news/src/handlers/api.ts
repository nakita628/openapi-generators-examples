import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    sValidator(
      'query',
      z.object({
        uri: z.string().default('').exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Home',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/Images/:guid',
    sValidator('param', z.object({ guid: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    sValidator('param', z.object({ newsletterKey: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    sValidator('param', z.object({ newsletterKey: z.string(), editionKey: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    sValidator(
      'param',
      z.object({ newsletterKey: z.string(), editionKey: z.string(), articleKey: z.string() }),
    ),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    sValidator(
      'query',
      z.object({
        postKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    sValidator('param', z.object({ indexKind: z.string(), indexKey: z.string() })),
    sValidator(
      'query',
      z.object({
        postKind: z.string().default('').exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:reference',
    sValidator('param', z.object({ reference: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    sValidator('param', z.object({ indexKind: z.string(), indexKey: z.string() })),
    sValidator(
      'query',
      z.object({
        postKind: z.string().default('').exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    sValidator('param', z.object({ mediaType: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string().default('1.0') })),
    (c) => { throw new Error('Not implemented') },
  )
