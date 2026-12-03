import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listingHandler = new Hono()
  .get(
    '/listing/car/auction/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        include_relevant_links: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/auction/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/auction/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/fsbo/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        include_relevant_links: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/fsbo/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/fsbo/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/uk/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/uk/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/uk/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
        include_relevant_links: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/car/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/heavy-equipment/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/heavy-equipment/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/heavy-equipment/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/motorcycle/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/motorcycle/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/motorcycle/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/uk/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/uk/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/uk/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/:id/extra',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listing/rv/:id/media',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
