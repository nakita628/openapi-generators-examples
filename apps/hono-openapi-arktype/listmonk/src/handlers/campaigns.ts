import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CampaignSchema,
  CampaignContentRequestSchema,
  CampaignRequestSchema,
  CampaignUpdateSchema,
  CampaignStatsSchema,
  CampaignAnalyticsCountSchema,
} from '../components'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    describeRoute({
      description: 'handles retrieval of campaigns',
      operationId: 'getCampaigns',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'list of campaigns',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'results?': type(CampaignSchema).array(),
                    'query?': 'string',
                    'total?': 'number.integer',
                    'per_page?': 'number.integer',
                    'page?': 'number.integer',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'scheduled' | 'running' | 'paused' | 'cancelled'").array(),
        ),
        'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order?': "'ASC' | 'DESC'",
        'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns',
    describeRoute({
      description: 'handles campaign creation',
      operationId: 'createCampaign',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'new campaign object',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CampaignUpdateSchema })) },
          },
        },
      },
    }),
    validator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:id',
    describeRoute({
      description: 'handles retrieval of campaigns.',
      operationId: 'getCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'campaign object',
          content: { 'application/json': { schema: resolver(type({ 'data?': CampaignSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id',
    describeRoute({
      description: 'handle updation of campaign',
      operationId: 'updateCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'updated campaign object',
          content: {
            'application/json': { schema: resolver(type({ 'data?': CampaignUpdateSchema })) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaigns/:id',
    describeRoute({
      description: 'deletes specified campaign',
      operationId: 'deleteCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/running/stats',
    describeRoute({
      description: 'returns stats of a given set of campaign IDs.',
      operationId: 'getRunningCampaignStats',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'list of stats for given set of campaign ids',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(CampaignStatsSchema).array() })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/analytics/:type',
    describeRoute({
      description: 'retrieves view counts for a campaign.',
      operationId: 'getCampaignAnalytics',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'list of stats for given set of campaign ids',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(CampaignAnalyticsCountSchema).array() })),
            },
          },
        },
      },
    }),
    validator('param', type({ type: "'links' | 'views' | 'clicks' | 'bounces'" })),
    validator(
      'query',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: 'string',
        id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:id/preview',
    describeRoute({
      description: 'renders the HTML preview of a campaign body',
      operationId: 'previewCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'HTML Preview of requested campaign',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/preview',
    describeRoute({
      description: 'renders the HTML preview of a campaign body',
      operationId: 'updatePreviewCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'HTML Preview of requested campaign',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'template_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('template id'),
        'content_type?': type('string').describe('content type'),
        'body?': type('string').describe('template body'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/text',
    describeRoute({
      description: 'renders the HTML preview of a campaign body',
      operationId: 'previewCampaignTextById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'template_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('template id'),
        'content_type?': type('string').describe('content type'),
        'body?': type('string').describe('campaign body'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id/status',
    describeRoute({
      description: 'handles campaign status modification',
      operationId: 'updateCampaignStatusById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: { 'application/json': { schema: resolver(type({ 'data?': CampaignSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ 'status?': "'scheduled' | 'running' | 'paused' | 'cancelled'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id/archive',
    describeRoute({
      description: 'handles campaign status modification',
      operationId: 'updateCampaignArchiveById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'archive?': 'boolean',
        'archive_template_id?': 'number.integer',
        'archive_meta?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/content',
    describeRoute({
      description: 'handles campaign content (body) format conversions.',
      operationId: 'createCampaignContentById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'string' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', CampaignContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/test',
    describeRoute({
      description: 'handles sending of campaign message to arbitrary subscribers for testing',
      operationId: 'testCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', CampaignRequestSchema),
    validator(
      'form',
      type({
        'template_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('template id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
