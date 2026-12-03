import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CampaignRequestSchema,
  CampaignResponseSchema,
  GlobalErrorResponseSchemaSchema,
} from '../components'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all of your campaigns.**\n\nReturns campaigns in reverse order they were created (newest first).\n\nReturns an empty array if no campaigns exist.',
      operationId: 'GET_campaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        categories: ['spring line'],
                        custom_unsubscribe_url: '',
                        html_content:
                          '<html><head><title></title></head><body><p>Check out our spring line!</p></body></html>',
                        id: 986724,
                        ip_pool: 'marketing',
                        list_ids: [110, 124],
                        plain_content: 'Check out our spring line!',
                        segment_ids: [110],
                        sender_id: 124451,
                        status: 'Draft',
                        subject: 'New Products for Spring!',
                        suppression_group_id: 42,
                        title: 'March Newsletter',
                      },
                      {
                        categories: ['winter line'],
                        custom_unsubscribe_url: '',
                        html_content:
                          '<html><head><title></title></head><body><p>Last call for winter clothes!</p></body></html>',
                        id: 986723,
                        ip_pool: 'marketing',
                        list_ids: [110, 124],
                        plain_content: 'Last call for winter clothes!',
                        segment_ids: [110],
                        sender_id: 124451,
                        status: 'Sent',
                        subject: 'Final Winter Product Sale!',
                        suppression_group_id: 42,
                        title: 'February Newsletter',
                      },
                    ],
                  },
                },
              },
              schema: resolver(v.partial(v.object({ result: v.array(CampaignResponseSchema) }))),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all Campaigns',
      tags: ['Campaigns API'],
    }),
    validator(
      'query',
      v.object({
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns',
    describeRoute({
      description:
        '**This endpoint allows you to create a campaign.**\n\nIn order to send or schedule the campaign, you will be required to provide a subject, sender ID, content (we suggest both html and plain text), and at least one list or segment ID. This information is not required when you create a campaign.',
      operationId: 'POST_campaigns',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    categories: ['spring line'],
                    custom_unsubscribe_url: '',
                    html_content:
                      '<html><head><title></title></head><body><p>Check out our spring line!</p></body></html>',
                    id: 986724,
                    ip_pool: 'marketing',
                    list_ids: [110, 124],
                    plain_content: 'Check out our spring line!',
                    segment_ids: [110],
                    sender_id: 124451,
                    status: 'Draft',
                    subject: 'New Products for Spring!',
                    suppression_group_id: 42,
                    title: 'March Newsletter',
                  },
                },
              },
              schema: resolver(CampaignResponseSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'title', message: "title can't be blank" },
                      { field: 'title', message: 'title is too long (maximum is 100 characters)' },
                      { field: 'categories', message: 'categories exceeds 10 category limit' },
                      { field: 'html_content', message: 'html_content exceeds the 1MB limit' },
                      { field: 'plain_content', message: 'plain_content exceeds the 1MB limit' },
                      { field: 'sender_id', message: 'sender_id does not exist' },
                      {
                        field: 'sender_id',
                        message: 'sender_id is not a verified sender identity',
                      },
                      { field: 'list_ids', message: 'list_ids do not all exist' },
                      { field: 'segment_ids', message: 'segment_ids do not all exist' },
                      { field: 'ip_pool', message: 'The ip pool you provided is invalid' },
                      {
                        field: 'suppression_group_id',
                        message: 'suppression_group_id does not exist',
                      },
                      {
                        field: 'unsubscribes',
                        message:
                          'Either suppression_group_id or custom_unsubscribe_url may be set/used, but not both. Please remove one before setting the other.',
                      },
                      { field: null, message: 'The JSON you have submitted cannot be parsed.' },
                      {
                        field: null,
                        message:
                          "You've reached your limit of 250 campaigns. Please delete one or more and try again.",
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"title": "title can\'t be blank"\n"title": "title is too long (maximum is 100 characters)"\n"categories": "categories exceeds 10 category limit"\n"html_content": "html_content exceeds the 1MB limit"\n"plain_content": "plain_content exceeds the 1MB limit"\n"sender_id": "sender_id does not exist"\n"sender_id": "sender_id is not a verified sender identity"\n"list_ids": "list_ids do not all exist"\n"segment_ids": "segment_ids do not all exist"\n"ip_pool": "The ip pool you provided is invalid"\n"suppression_group_id": "suppression_group_id does not exist"\n"unsubscribes": "Either suppression_group_id or custom_unsubscribe_url may be set/used, but not both. Please remove one before setting the other."\n"": "The JSON you have submitted cannot be parsed."\n"": "You\'ve reached your limit of 250 campaigns. Please delete one or more and try again."',
        },
        '401': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:campaign_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific campaign.**',
      operationId: 'GET_campaigns-campaign_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    categories: ['spring line'],
                    custom_unsubscribe_url: '',
                    html_content:
                      '<html><head><title></title></head><body><p>Check out our spring line!</p></body></html>',
                    id: 986724,
                    ip_pool: 'marketing',
                    list_ids: [110],
                    plain_content: 'Check out our spring line!',
                    segment_ids: [110],
                    sender_id: 124451,
                    status: 'Draft',
                    subject: 'New Products for Spring!',
                    suppression_group_id: 42,
                    title: 'March Newsletter',
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    categories: v.array(v.string()),
                    custom_unsubscribe_url: v.string(),
                    html_content: v.string(),
                    id: v.pipe(v.number(), v.integer()),
                    ip_pool: v.string(),
                    list_ids: v.array(v.pipe(v.number(), v.integer())),
                    plain_content: v.string(),
                    segment_ids: v.array(v.pipe(v.number(), v.integer())),
                    sender_id: v.pipe(v.number(), v.integer()),
                    status: v.string(),
                    subject: v.string(),
                    suppression_group_id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(v.object({})),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(v.object({})),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a single campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaigns/:campaign_id',
    describeRoute({
      description: '**This endpoint allows you to delete a specific campaign.**',
      operationId: 'DELETE_campaigns-campaign_id',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(v.object({})),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaigns/:campaign_id',
    describeRoute({
      description:
        "**This endpoint allows you to update a specific campaign.**\n\nThis is especially useful if you only set up the campaign using POST /campaigns, but didn't set many of the parameters.",
      operationId: 'PATCH_campaigns-campaign_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    categories: ['summer line'],
                    custom_unsubscribe_url: '',
                    html_content:
                      '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
                    id: 986724,
                    ip_pool: 'marketing',
                    list_ids: [110, 124],
                    plain_content: 'Check out our summer line!',
                    segment_ids: [110],
                    sender_id: 124451,
                    status: 'Draft',
                    subject: 'New Products for Summer!',
                    suppression_group_id: 42,
                    title: 'May Newsletter',
                  },
                },
              },
              schema: resolver(CampaignResponseSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'title', message: "title can't be blank" },
                      { field: 'title', message: 'title is too long (maximum is 100 characters)' },
                      { field: 'categories', message: 'categories exceeds 10 category limit' },
                      { field: 'html_content', message: 'html_content exceeds the 1MB limit' },
                      { field: 'plain_content', message: 'plain_content exceeds the 1MB limit' },
                      { field: 'sender_id', message: 'sender_id does not exist' },
                      {
                        field: 'sender_id',
                        message: 'sender_id is not a verified sender identity',
                      },
                      { field: 'list_ids', message: 'list_ids do not all exist' },
                      { field: 'segment_ids', message: 'segment_ids do not all exist' },
                      { field: 'ip_pool', message: 'The ip pool you provided is invalid' },
                      {
                        field: 'suppression_group_id',
                        message: 'suppression_group_id does not exist',
                      },
                      {
                        field: 'unsubscribes',
                        message:
                          'Either suppression_group_id or custom_unsubscribe_url may be set/used, but not both. Please remove one before setting the other.',
                      },
                      { field: null, message: 'The JSON you have submitted cannot be parsed.' },
                    ],
                  },
                },
              },
              schema: resolver(v.object({})),
            },
          },
          description:
            '"title": "title can\'t be blank"\n"title": "title is too long (maximum is 100 characters)"\n"categories": "categories exceeds 10 category limit"\n"html_content": "html_content exceeds the 1MB limit"\n"plain_content": "plain_content exceeds the 1MB limit"\n"sender_id": "sender_id does not exist"\n"sender_id": "sender_id is not a verified sender identity"\n"list_ids": "list_ids do not all exist"\n"segment_ids": "segment_ids do not all exist"\n"ip_pool": "The ip pool you provided is invalid"\n"suppression_group_id": "suppression_group_id does not exist"\n"unsubscribes": "Either suppression_group_id or custom_unsubscribe_url may be set/used, but not both. Please remove one before setting the other."\n"": "The JSON you have submitted cannot be parsed."',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: null,
                        message: 'You may only update a campaign when it is in draft mode.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(v.object({})),
            },
          },
          description: '"": "You may only update a campaign when it is in draft mode."',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          categories: v.pipe(
            v.array(v.string()),
            v.description('The categories you want to tag on this campaign.'),
          ),
          html_content: v.pipe(v.string(), v.description('The HTML content of this campaign.')),
          plain_content: v.pipe(v.string(), v.description('The plain content of this campaign.')),
          subject: v.pipe(v.string(), v.description('The subject line for your campaign.')),
          title: v.pipe(v.string(), v.description('The title of the campaign.')),
        }),
        v.metadata({
          examples: [
            {
              categories: ['summer line'],
              html_content:
                '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
              plain_content: 'Check out our summer line!',
              subject: 'New Products for Summer!',
              title: 'May Newsletter',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:campaign_id/schedules',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the date and time that a campaign has been scheduled to be sent.**',
      operationId: 'GET_campaigns-campaign_id-schedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { send_at: 1490778528 } } },
              schema: resolver(
                v.object({
                  send_at: v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'View Scheduled Time of a Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:campaign_id/schedules',
    describeRoute({
      description:
        "**This endpoint allows you to schedule a specific date and time for your campaign to be sent.**\n\nIf you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid those times (for example, scheduling at 10:53) can result in lower deferral rates because it won't be going through our servers at the same times as everyone else's mail.",
      operationId: 'POST_campaigns-campaign_id-schedules',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: { value: { id: 1234, send_at: 1489771528, status: 'Scheduled' } },
              },
              schema: resolver(
                v.object({
                  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The campaign ID.')),
                  send_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The date time you scheduled your campaign to be sent.'),
                  ),
                  status: v.pipe(
                    v.literal('Scheduled'),
                    v.description('The status of your campaign.'),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'subject', message: "subject can't be blank" },
                      { field: 'sender_id', message: "sender_id can't be blank" },
                      {
                        field: 'plain_content',
                        message:
                          "plain_content can't be blank, please provide plain text or html content",
                      },
                      {
                        field: 'list_id',
                        message: 'You must select at least 1 segment or 1 list to send to.',
                      },
                      {
                        field: 'unsubscribe_tag',
                        message:
                          'An [unsubscribe] tag in both your html and plain content is required to send a campaign.',
                      },
                      {
                        field: 'suppression_group_id',
                        message:
                          'Either a suppression_group_id or custom_unsubscribe_url is required to send a campaign.',
                      },
                      {
                        field: null,
                        message:
                          'You do not have enough credits to send this campaign. Upgrade your plan to send more: https://app.sendgrid.com/settings/billing',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"subject": "subject can\'t be blank"\n"sender_id": "sender_id can\'t be blank"\n"plain_content": "plain_content can\'t be blank, please provide plain text or html content"\n"list_ids": "You must select at least 1 segment or 1 list to send to."\n"send_at": "Please choose a future time for sending your campaign."\n"unsubscribe_tag": "An [unsubscribe] tag in both your html and plain content is required to send a campaign."\n"suppression_group_id": "Either a suppression_group_id or custom_unsubscribe_url is required to send a campaign."\n"": "The JSON you have submitted cannot be parsed."\n"":"You do not have enough credits to send this campaign. Upgrade your plan to send more: https://app.sendgrid.com/settings/billing"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: null,
                        message:
                          'You cannot POST to a campaign that has already sent or scheduled. However you can update a scheduled campaign with a PATCH.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"": "You cannot POST to a campaign that has already sent or scheduled. However you can update a scheduled campaign with a PATCH."',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Schedule a Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          send_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unix timestamp for the date and time you would like your campaign to be sent out.',
            ),
          ),
        }),
        v.metadata({ examples: [{ send_at: 1489771528 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaigns/:campaign_id/schedules',
    describeRoute({
      description:
        '**This endpoint allows you to unschedule a campaign that has already been scheduled to be sent.**\n\nA successful unschedule will return a 204.\nIf the specified campaign is in the process of being sent, the only option is to cancel (a different method).',
      operationId: 'DELETE_campaigns-campaign_id-schedules',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: null, message: 'This campaign is already In Progress.' },
                      { field: null, message: 'This campaign is already Sent.' },
                      { field: null, message: 'This campaign is already Paused.' },
                      { field: null, message: 'This campaign is already Canceled.' },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"": "This campaign is already In Progress."\n"": "This campaign is already Sent."\n"": "This campaign is already Paused."\n"": "This campaign is already Canceled."',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Unschedule a Scheduled Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/campaigns/:campaign_id/schedules',
    describeRoute({
      description:
        '**This endpoint allows to you change the scheduled time and date for a campaign to be sent.**',
      operationId: 'PATCH_campaigns-campaign_id-schedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The campaign ID')),
                  send_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The unix timestamp to send the campaign.'),
                  ),
                  status: v.pipe(v.string(), v.description('The status of the schedule.')),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'send_at',
                        message: 'Please choose a future time for sending your campaign.',
                      },
                      { field: null, message: 'The JSON you have submitted cannot be parsed.' },
                      {
                        field: null,
                        message:
                          'You do not have enough credits to send this campaign. Upgrade your plan to send https://app.sendgrid.com/settings/billing',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"": "The JSON you have submitted cannot be parsed."\n"send_at": "Please choose a future time for sending your campaign."\n"":"You do not have enough credits to send this campaign. Upgrade your plan to send more: https://app.sendgrid.com/settings/billing"',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'send_at',
                        message: 'You cannot update the send_at value of non-scheduled campaign.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"send_at": "You cannot update the send_at value of non-scheduled campaign."',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a Scheduled Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          send_at: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
        v.metadata({ examples: [{ send_at: 1489451436 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:campaign_id/schedules/now',
    describeRoute({
      description:
        '**This endpoint allows you to immediately send an existing campaign.**\n\nNormally a POST request would have a body, but since this endpoint is telling us to send a resource that is already created, a request body is not needed.',
      operationId: 'POST_campaigns-campaign_id-schedules-now',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 1234, status: 'Scheduled' } } },
              schema: resolver(
                v.object({
                  id: v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  status: v.string(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'subject', message: "subject can't be blank" },
                      { field: 'sender_id', message: "sender_id can't be blank" },
                      {
                        field: 'plain_content',
                        message:
                          "plain_content can't be blank, please provide plain text or html content",
                      },
                      {
                        field: 'list_id',
                        message: 'You must select at least 1 segment or 1 list to send to.',
                      },
                      {
                        field: 'unsubscribe_tag',
                        message:
                          'An [unsubscribe] tag in both your html and plain content is required to send a campaign.',
                      },
                      {
                        field: 'suppression_group_id',
                        message:
                          'Either a suppression_group_id or custom_unsubscribe_url is required to send a campaign.',
                      },
                      {
                        field: null,
                        message:
                          'You do not have enough credits to send this campaign. Upgrade your plan to send more: https://app.sendgrid.com/settings/billing',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"subject": "subject can\'t be blank"\n"sender_id": "sender_id can\'t be blank"\n"plain_content": "plain_content can\'t be blank, please provide plain text or html content"\n"list_ids": "You must select at least 1 segment or 1 list to send to."\n"unsubscribe_tag": "An [unsubscribe] tag in both your html and plain content is required to send a campaign."\n"suppression_group_id": "Either a suppression_group_id or custom_unsubscribe_url is required to send a campaign."\n"": "You do not have enough credits to send this campaign. Upgrade your plan to send more: https://app.sendgrid.com/settings/billing"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: null,
                        message: 'You may only send a campaign when it is in draft mode.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "You may only send a campaign when it is in draft mode."',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Send a Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:campaign_id/schedules/test',
    describeRoute({
      description:
        '**This endpoint allows you to send a test campaign.**\n\nTo send to multiple addresses, use an array for the JSON "to" value ["one@address","two@address"]',
      operationId: 'POST_campaigns-campaign_id-schedules-test',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(v.object({ to: v.string() })) } },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'send_at',
                        message: 'Please choose a future time for sending your campaign.',
                      },
                      { field: null, message: 'The JSON you have submitted cannot be parsed.' },
                      {
                        field: null,
                        message:
                          'You do not have enough credits to send this campaign. Upgrade your plan to send more: https://app.sendgrid.com/settings/billing',
                      },
                    ],
                  },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description:
            '"": "The JSON you have submitted cannot be parsed."\n"to": "Please provide an email address to which the test should be sent."\n"to": "You can only send tests to 10 addresses at a time."\n"subject": "Please add a subject to your campaign before sending a test."\n"plain_content": "Plain content and html content can\'t both be blank. Please set one of these values before sending a test."\n"sender_id": "Please assign a sender identity to your campaign before sending a test."',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'not found' }] } },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '"": "not found"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Send a Test Campaign',
      tags: ['Campaigns API'],
    }),
    validator(
      'param',
      v.object({
        campaign_id: v.pipe(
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
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          to: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address that should receive the test campaign.'),
          ),
        }),
        v.metadata({ examples: [{ to: 'your.email@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
