import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    describeRoute({
      operationId: 'get_search_domain_item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
          description: 'Success',
        },
        '403': { description: 'api_key is not valid' },
        '404': { description: 'Results not found' },
      },
      summary: 'Domains Database Search',
      tags: ['domains/'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        zone: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id',
    describeRoute({
      operationId: 'get_tld_domain_item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get TLD records',
      tags: ['domains/'],
    }),
    validator('param', z.object({ zone_id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download Whole Dataset for TLD',
      tags: ['domains/'],
    }),
    validator('param', z.object({ zone_id: z.string() })),
    validator(
      'query',
      z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/search',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Domains Search for TLD',
      tags: ['domains/'],
    }),
    validator('param', z.object({ zone_id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
        domain: z.string().exactOptional(),
        country: z.string().exactOptional(),
        isDead: z.stringbool().exactOptional(),
        A: z.string().exactOptional(),
        NS: z.string().exactOptional(),
        CNAME: z.string().exactOptional(),
        MX: z.string().exactOptional(),
        TXT: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get added domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download added domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Get deleted domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      z.object({
        api_key: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted/download',
    describeRoute({
      responses: {
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'Download deleted domains, latest if date not specified',
      tags: ['domains/'],
    }),
    validator(
      'query',
      z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/list',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UpdateModelSchema) } },
          description: 'Success',
        },
        '403': { description: "No api_key or it's not valid" },
        '404': { description: 'Results not found' },
      },
      summary: 'List of updates',
      tags: ['domains/'],
    }),
    validator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
