import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const salesHandler = new Hono()
  .get(
    '/sales/reverb',
    describeRoute({
      description: 'View upcoming and live Reverb official sales.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'View upcoming and live Reverb official sales.',
      tags: ['sales'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales/seller',
    describeRoute({
      description: 'View your created sales.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'View your created sales.',
      tags: ['sales'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales/:sale_id/listings',
    describeRoute({
      description: 'Add listings to a sale',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Add listings to a sale',
      tags: ['sales'],
    }),
    validator('param', v.object({ sale_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales/:sale_id/listings',
    describeRoute({
      description: 'Remove a listing from a sale',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Remove a listing from a sale',
      tags: ['sales'],
    }),
    validator('param', v.object({ sale_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales/:slug',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['sales'] }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
