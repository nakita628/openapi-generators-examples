import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ChangeEventSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const changeEventsHandler = new Hono()
  .get(
    '/change_events',
    describeRoute({
      tags: ['Change Events'],
      operationId: 'listChangeEvents',
      description:
        'List all of the existing Change Events.\n\nScoped OAuth requires: `change_events.read`\n',
      summary: 'List Change Events',
      responses: {
        '200': {
          description: 'The array of Change Events returned by the query.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ change_events: v.array(ChangeEventSchema) }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_events: [
                      {
                        summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                        id: '01BBYA6PEVW6A852BUO6QYUE7O',
                        timestamp: '2020-07-17T08:42:58Z',
                        type: 'change_event',
                        source: 'acme-build-pipeline-tool-default-i-9999',
                        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                        custom_details: {
                          build_state: 'passed',
                          build_number: '2',
                          run_time: '1236s',
                        },
                        links: [
                          {
                            href: 'https://acme.pagerduty.dev/build/2',
                            text: 'View more details in Acme!',
                          },
                        ],
                      },
                      {
                        summary: 'Build Success - Increase snapshot create timeout to 15 seconds',
                        id: '01BBYA6PDIXPL8KO1HPIUL9CZN',
                        timestamp: '2020-07-17T07:42:58Z',
                        type: 'change_event',
                        source: 'acme-build-pipeline-tool-default-i-9999',
                        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                        custom_details: {
                          build_state: 'passed',
                          build_number: '1',
                          run_time: '1233s',
                        },
                        links: [
                          {
                            href: 'https://acme.pagerduty.dev/build/1',
                            text: 'View more details in Acme!',
                          },
                        ],
                      },
                    ],
                    limit: null,
                    offset: null,
                    total: null,
                    more: false,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'integration_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(/YYYY-MM-DDThh:mm:ssZ/),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(/YYYY-MM-DDThh:mm:ssZ/),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/change_events',
    describeRoute({
      summary: 'Create a Change Event',
      description:
        'Sending Change Events is documented as part of the V2 Events API. See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api).\n',
      operationId: 'createChangeEvent',
      tags: ['Change Events'],
      responses: {
        '202': {
          description:
            'See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api) in the V2 Events API reference.',
        },
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/change_events/:id',
    describeRoute({
      tags: ['Change Events'],
      operationId: 'getChangeEvent',
      description:
        'Get details about an existing Change Event.\n\nScoped OAuth requires: `change_events.read`\n',
      summary: 'Get a Change Event',
      responses: {
        '200': {
          description: 'The Change Event requested.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ change_event: ChangeEventSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_event: {
                      summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                      timestamp: '2020-07-17T08:42:58Z',
                      type: 'change_event',
                      source: 'acme-build-pipeline-tool-default-i-9999',
                      integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                      services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                      custom_details: {
                        build_state: 'passed',
                        build_number: '2',
                        run_time: '1236s',
                      },
                      links: [
                        {
                          href: 'https://acme.pagerduty.dev/build/2',
                          text: 'View more details in Acme!',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/change_events/:id',
    describeRoute({
      summary: 'Update a Change Event',
      description:
        'Update an existing Change Event\n\nScoped OAuth requires: `change_events.write`\n',
      tags: ['Change Events'],
      operationId: 'updateChangeEvent',
      responses: {
        '200': {
          description: 'The Change Event that was updated.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ change_event: ChangeEventSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_event: {
                      summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                      timestamp: '2020-07-17T08:42:58Z',
                      type: 'change_event',
                      source: 'acme-build-pipeline-tool-default-i-9999',
                      integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                      services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                      custom_details: {
                        build_state: 'passed',
                        build_number: '2',
                        run_time: '1236s',
                      },
                      links: [
                        {
                          href: 'https://acme.pagerduty.dev/build/2',
                          text: 'View more details in Acme!',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ change_event: ChangeEventSchema })),
    (c) => { throw new Error('Not implemented') },
  )
