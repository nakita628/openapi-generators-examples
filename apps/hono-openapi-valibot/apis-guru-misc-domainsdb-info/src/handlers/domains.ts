import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        zone: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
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
    validator('param', v.object({ zone_id: v.string() })),
    validator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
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
    validator('param', v.object({ zone_id: v.string() })),
    validator('query', v.partial(v.object({ api_key: v.string(), date: v.string() }))),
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
    validator('param', v.object({ zone_id: v.string() })),
    validator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        country: v.optional(v.string()),
        isDead: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        A: v.optional(v.string()),
        NS: v.optional(v.string()),
        CNAME: v.optional(v.string()),
        MX: v.optional(v.string()),
        TXT: v.optional(v.string()),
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
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
    validator('query', v.partial(v.object({ api_key: v.string(), date: v.string() }))),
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
      v.object({
        api_key: v.optional(v.string()),
        date: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
    validator('query', v.partial(v.object({ api_key: v.string(), date: v.string() }))),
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
    validator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
