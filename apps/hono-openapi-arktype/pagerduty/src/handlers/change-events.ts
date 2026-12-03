import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'change_events?': type(ChangeEventSchema).array() })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'integration_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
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
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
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
              schema: resolver(type({ 'change_event?': ChangeEventSchema })),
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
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
              schema: resolver(type({ 'change_event?': ChangeEventSchema })),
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator('json', type({ change_event: ChangeEventSchema })),
    (c) => { throw new Error('Not implemented') },
  )
