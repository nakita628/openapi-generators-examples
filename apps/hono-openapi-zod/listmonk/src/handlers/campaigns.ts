import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z
                    .object({
                      results: z.array(CampaignSchema).exactOptional(),
                      query: z.string().exactOptional(),
                      total: z.int().exactOptional(),
                      per_page: z.int().exactOptional(),
                      page: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['scheduled', 'running', 'paused', 'cancelled'])),
          )
          .exactOptional(),
        no_body: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        query: z.string().exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ data: CampaignUpdateSchema.exactOptional() })),
            },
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CampaignSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ no_body: z.stringbool().exactOptional() })),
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
            'application/json': {
              schema: resolver(z.object({ data: CampaignUpdateSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
              schema: resolver(z.object({ data: z.array(CampaignStatsSchema).exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
              schema: resolver(
                z.object({ data: z.array(CampaignAnalyticsCountSchema).exactOptional() }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ type: z.enum(['links', 'views', 'clicks', 'bounces']) })),
    validator('query', z.object({ from: z.iso.date(), to: z.string(), id: z.string() })),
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
          content: {
            'text/html': {
              schema: resolver(
                z
                  .string()
                  .meta({
                    examples: [
                      '<h3>Hi John!</h3>This is a   e-mail campaign. Your second name is Doe and you are from Bengaluru',
                    ],
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
          content: {
            'text/html': {
              schema: resolver(
                z
                  .string()
                  .meta({
                    examples: [
                      '<h3>Hi John!</h3>This is a   e-mail campaign. Your second name is Doe and you are from Bengaluru',
                    ],
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        template_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'template id' })
          .exactOptional(),
        content_type: z.string().meta({ description: 'content type' }).exactOptional(),
        body: z.string().meta({ description: 'template body' }).exactOptional(),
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
          content: {
            'text/html': {
              schema: resolver(
                z
                  .string()
                  .meta({
                    examples: [
                      '<h3>Hi John!</h3><p>This is a test e-mail campaign. Your second name is Doe and you are from Bengaluru</p>',
                    ],
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        template_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'template id' })
          .exactOptional(),
        content_type: z.string().meta({ description: 'content type' }).exactOptional(),
        body: z.string().meta({ description: 'campaign body' }).exactOptional(),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: CampaignSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({ status: z.enum(['scheduled', 'running', 'paused', 'cancelled']).exactOptional() }),
    ),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        archive: z.boolean().exactOptional(),
        archive_template_id: z.int().exactOptional(),
        archive_meta: z.object({}).exactOptional(),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', CampaignRequestSchema),
    validator(
      'form',
      z.object({
        template_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'template id' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
