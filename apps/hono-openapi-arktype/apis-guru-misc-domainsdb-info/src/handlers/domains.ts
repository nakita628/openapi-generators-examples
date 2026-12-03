import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'zone?': 'string',
        'country?': 'string',
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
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
    validator('param', type({ zone_id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'country?': 'string',
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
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
    validator('param', type({ zone_id: 'string' })),
    validator('query', type({ 'api_key?': 'string', 'date?': 'string' })),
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
    validator('param', type({ zone_id: 'string' })),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'country?': 'string',
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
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
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('query', type({ 'api_key?': 'string', 'date?': 'string' })),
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
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('query', type({ 'api_key?': 'string', 'date?': 'string' })),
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
    validator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
