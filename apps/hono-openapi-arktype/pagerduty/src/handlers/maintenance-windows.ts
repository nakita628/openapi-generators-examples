import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MaintenanceWindowSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const maintenanceWindowsHandler = new Hono()
  .get(
    '/maintenance_windows',
    describeRoute({
      tags: ['Maintenance Windows'],
      operationId: 'listMaintenanceWindows',
      description:
        'List existing maintenance windows, optionally filtered by service and/or team, or whether they are from the past, present or future.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'List maintenance windows',
      responses: {
        '200': {
          description: 'A paginated array of maintenance windows.',
          content: {
            'application/json': {
              schema: resolver(
                type(PaginationSchema).and(
                  type({ maintenance_windows: type(MaintenanceWindowSchema).array() }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    maintenance_windows: [
                      {
                        id: 'PW98YIO',
                        type: 'maintenance_window',
                        summary: 'Immanentizing the eschaton',
                        self: 'https://api.pagerduty.com/maintenance_windows/PW98YIO',
                        html_url:
                          'https://subdomain.pagerduty.com/service-directory/maintenance-windows/PW98YIO',
                        sequence_number: 1,
                        start_time: '2015-11-09T20:00:00-05:00',
                        end_time: '2015-11-09T22:00:00-05:00',
                        description: 'Immanentizing the eschaton',
                        services: [
                          {
                            id: 'PIJ90N7',
                            type: 'service_reference',
                            summary: 'My Mail Service',
                            self: 'https://api.pagerduty.com/services/PIJ90N7',
                            html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                          },
                        ],
                        teams: [
                          {
                            id: 'PQ9K7I8',
                            type: 'team_reference',
                            summary: 'Engineering',
                            self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                            html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                          },
                        ],
                        created_by: {
                          id: 'PXPGF42',
                          type: 'user_reference',
                          summary: 'Earline Greenholt',
                          self: 'https://api.pagerduty.com/users/PXPGF42',
                          html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                        },
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      type({
        'query?': 'string',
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
        'service_ids[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include[]?': "'teams' | 'services' | 'users'",
        'filter?': "'past' | 'future' | 'ongoing' | 'open' | 'all'",
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/maintenance_windows',
    describeRoute({
      tags: ['Maintenance Windows'],
      operationId: 'createMaintenanceWindow',
      description:
        'Create a new maintenance window for the specified services. No new incidents will be created for a service that is in maintenance.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Create a maintenance window',
      responses: {
        '201': {
          description: 'The maintenance window that was created.',
          content: {
            'application/json': {
              schema: resolver(type({ maintenance_window: MaintenanceWindowSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    maintenance_window: {
                      id: 'PW98YIO',
                      type: 'maintenance_window',
                      summary: 'Immanentizing the eschaton',
                      self: 'https://api.pagerduty.com/maintenance_windows/PW98YIO',
                      html_url:
                        'https://subdomain.pagerduty.com/service-directory/maintenance-windows/PW98YIO',
                      sequence_number: 1,
                      start_time: '2015-11-09T20:00:00-05:00',
                      end_time: '2015-11-09T22:00:00-05:00',
                      description: 'Immanentizing the eschaton',
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      created_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      type({ accept: 'string', 'content-type': "'application/json'", from: 'string.email' }),
    ),
    validator('json', type({ maintenance_window: MaintenanceWindowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance_windows/:id',
    describeRoute({
      tags: ['Maintenance Windows'],
      operationId: 'getMaintenanceWindow',
      description:
        'Get an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get a maintenance window',
      responses: {
        '200': {
          description: 'The maintenance window that was updated.',
          content: {
            'application/json': {
              schema: resolver(type({ maintenance_window: MaintenanceWindowSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    maintenance_window: {
                      id: 'PW98YIO',
                      type: 'maintenance_window',
                      summary: 'Immanentizing the eschaton',
                      self: 'https://api.pagerduty.com/maintenance_windows/PW98YIO',
                      html_url:
                        'https://subdomain.pagerduty.com/service-directory/maintenance-windows/PW98YIO',
                      sequence_number: 1,
                      start_time: '2015-11-09T20:00:00-05:00',
                      end_time: '2015-11-09T22:00:00-05:00',
                      description: 'Immanentizing the eschaton',
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      created_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'include[]?': "'teams' | 'services' | 'users'" })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/maintenance_windows/:id',
    describeRoute({
      tags: ['Maintenance Windows'],
      operationId: 'updateMaintenanceWindow',
      description:
        'Update an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update a maintenance window',
      responses: {
        '200': {
          description: 'The maintenance window that was updated.',
          content: {
            'application/json': {
              schema: resolver(type({ maintenance_window: MaintenanceWindowSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    maintenance_window: {
                      id: 'PW98YIO',
                      type: 'maintenance_window',
                      summary: 'Immanentizing the eschaton',
                      self: 'https://api.pagerduty.com/maintenance_windows/PW98YIO',
                      html_url:
                        'https://subdomain.pagerduty.com/service-directory/maintenance-windows/PW98YIO',
                      sequence_number: 1,
                      start_time: '2015-11-09T20:00:00-05:00',
                      end_time: '2015-11-09T22:00:00-05:00',
                      description: 'Immanentizing the eschaton',
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Mail Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      teams: [
                        {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          summary: 'Engineering',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                          html_url: 'https://subdomain.pagerduty.com/teams/PQ9K7I8',
                        },
                      ],
                      created_by: {
                        id: 'PXPGF42',
                        type: 'user_reference',
                        summary: 'Earline Greenholt',
                        self: 'https://api.pagerduty.com/users/PXPGF42',
                        html_url: 'https://subdomain.pagerduty.com/users/PXPGF42',
                      },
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator('json', type({ maintenance_window: MaintenanceWindowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance_windows/:id',
    describeRoute({
      tags: ['Maintenance Windows'],
      operationId: 'deleteMaintenanceWindow',
      description:
        "Delete an existing maintenance window if it's in the future, or end it if it's currently on-going. If the maintenance window has already ended it cannot be deleted.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n",
      summary: 'Delete or end a maintenance window',
      responses: {
        '204': { description: 'The maintenance window was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': {
          description: "The maintenance window can't be deleted because it has already ended.",
        },
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
