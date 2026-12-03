import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        results: v.array(CampaignSchema),
                        query: v.string(),
                        total: v.pipe(v.number(), v.integer()),
                        per_page: v.pipe(v.number(), v.integer()),
                        page: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['scheduled', 'running', 'paused', 'cancelled'])),
          ),
          no_body: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          order: v.picklist(['ASC', 'DESC']),
          order_by: v.picklist(['name', 'status', 'created_at', 'updated_at']),
          query: v.string(),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: CampaignUpdateSchema }))),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: CampaignSchema }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          no_body: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: CampaignUpdateSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
              schema: resolver(v.partial(v.object({ data: v.array(CampaignStatsSchema) }))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(v.object({ data: v.array(CampaignAnalyticsCountSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ type: v.picklist(['links', 'views', 'clicks', 'bounces']) })),
    validator(
      'query',
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.string(),
        id: v.string(),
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
          content: {
            'text/html': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '<h3>Hi John!</h3>This is a   e-mail campaign. Your second name is Doe and you are from Bengaluru',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '<h3>Hi John!</h3>This is a   e-mail campaign. Your second name is Doe and you are from Bengaluru',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          template_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('template id'),
          ),
          content_type: v.pipe(v.string(), v.description('content type')),
          body: v.pipe(v.string(), v.description('template body')),
        }),
      ),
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
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '<h3>Hi John!</h3><p>This is a test e-mail campaign. Your second name is Doe and you are from Bengaluru</p>',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          template_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('template id'),
          ),
          content_type: v.pipe(v.string(), v.description('content type')),
          body: v.pipe(v.string(), v.description('campaign body')),
        }),
      ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: CampaignSchema }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(v.object({ status: v.picklist(['scheduled', 'running', 'paused', 'cancelled']) })),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          archive: v.boolean(),
          archive_template_id: v.pipe(v.number(), v.integer()),
          archive_meta: v.object({}),
        }),
      ),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', CampaignRequestSchema),
    validator(
      'form',
      v.partial(
        v.object({
          template_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('template id'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
