import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const shopsHandler = new Hono()
  .get(
    '/shops/:id/storefronts',
    describeRoute({
      description: 'Get storefront details on a shop.',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get storefront details on a shop.',
      tags: ['shops'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:shop_id/shipping_profiles',
    describeRoute({
      description: 'List of shipping profiles for your shop',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_profile'] }],
      summary: 'List of shipping profiles for your shop',
      tags: ['shops'],
    }),
    validator('param', z.object({ shop_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug',
    describeRoute({
      description: 'Get details on a shop.',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get details on a shop.',
      tags: ['shops'],
    }),
    validator('param', z.object({ slug: z.string() })),
    validator('query', z.object({ include_listing_count: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback',
    describeRoute({
      description: "Get seller's feedback",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Get seller's feedback",
      tags: ['shops'],
    }),
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/buyer',
    describeRoute({
      description: "Get seller's feedback as a buyer",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Get seller's feedback as a buyer",
      tags: ['shops'],
    }),
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/seller',
    describeRoute({
      description: "Get seller's feedback as a seller",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Get seller's feedback as a seller",
      tags: ['shops'],
    }),
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
