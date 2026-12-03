import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DealersResponseSchema, ErrorSchema } from '../components'

export const dealersHandler = new Hono()
  .get(
    '/dealers/car',
    describeRoute({
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      operationId: 'dealerSearch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealersResponseSchema) } },
          description: 'List of dealers for the search',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Find car dealers around',
      tags: ['Dealer API'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealers/car/uk',
    describeRoute({
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealersResponseSchema) } },
          description: 'List of dealers for the search',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Find car dealers around',
      tags: ['Dealer API'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        county: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealers/heavy-equipment',
    describeRoute({
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealersResponseSchema) } },
          description: 'List of dealers for the search',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Find car dealers around',
      tags: ['Dealer API'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealers/motorcycle',
    describeRoute({
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealersResponseSchema) } },
          description: 'List of dealers for the search',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Find car dealers around',
      tags: ['Dealer API'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dealers/rv',
    describeRoute({
      description: 'The dealers API returns a list of dealers around a given point and radius.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealersResponseSchema) } },
          description: 'List of dealers for the search',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Find car dealers around',
      tags: ['Dealer API'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(7000),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        country: z
          .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
          .exactOptional(),
        dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        listing_count_range: z.string().exactOptional(),
        inventory_url: z.string().exactOptional(),
        zip: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
        provider: z.stringbool().default(false).exactOptional(),
        facets: z.string().exactOptional(),
        range_facets: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
