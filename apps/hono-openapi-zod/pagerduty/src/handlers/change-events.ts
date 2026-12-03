import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(
                z.object({ change_events: z.array(ChangeEventSchema).exactOptional() }),
              ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'integration_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        since: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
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
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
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
              schema: resolver(z.object({ change_event: ChangeEventSchema.exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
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
              schema: resolver(z.object({ change_event: ChangeEventSchema.exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ change_event: ChangeEventSchema })),
    (c) => { throw new Error('Not implemented') },
  )
