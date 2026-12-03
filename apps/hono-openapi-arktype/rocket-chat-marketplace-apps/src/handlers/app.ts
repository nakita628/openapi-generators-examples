import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AuthorizationErrorResponse, ForbiddenErrorResponse } from '../components'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  describeRoute({
    summary: "Get an App's Logs",
    tags: ['Manage Apps'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'offset?': 'number.integer',
                'logs?': type(
                  type({
                    '_id?': 'string',
                    'appId?': 'string',
                    'method?': 'string',
                    'entries?': type(
                      type({
                        'caller?': 'string',
                        'severity?': 'string',
                        'method?': 'string',
                        'timestamp?': 'string',
                        'args?': 'string[]',
                      }),
                    ).array(),
                    'startTime?': 'string',
                    'endTime?': 'string',
                    'totalTime?': 'number.integer',
                    '_createdAt?': 'string',
                    'instanceId?': 'string',
                    '_updatedAt?': 'string',
                  }),
                ).array(),
                'count?': 'number.integer',
                'total?': 'number.integer',
                'success?': 'boolean',
              }),
            ),
            examples: {
              'App Log': {
                value: {
                  offset: 0,
                  logs: [
                    {
                      _id: '68341684d387e3d7509267f6',
                      appId: '30d2e4bf-2402-4197-b844-e7082b07dc65',
                      method: 'scheduler:registration.auto.renew.scheduler',
                      entries: [
                        {
                          caller: 'anonymous OR constructor -> handleScheduler',
                          severity: 'debug',
                          method: 'scheduler:registration.auto.renew.scheduler',
                          timestamp: '2025-05-26T07:21:40.283Z',
                          args: [
                            'Job processor registration.auto.renew.scheduler is being executed...',
                          ],
                        },
                        {
                          caller: 'anonymous OR constructor -> handleScheduler',
                          severity: 'debug',
                          method: 'scheduler:registration.auto.renew.scheduler',
                          timestamp: '2025-05-26T07:21:40.295Z',
                          args: [
                            'Job processor registration.auto.renew.scheduler was successfully executed',
                          ],
                        },
                      ],
                      startTime: '2025-05-26T07:21:40.283Z',
                      endTime: '2025-05-26T07:21:40.295Z',
                      totalTime: 12,
                      _createdAt: '2025-05-26T07:21:40.295Z',
                      instanceId: 'ad219c7b-84a5-4077-9ede-f6f9d7c4d3bd',
                      _updatedAt: '2025-05-26T07:21:40.296Z',
                    },
                    {
                      _id: '68340f7cd387e3d7509267f5',
                      appId: '30d2e4bf-2402-4197-b844-e7082b07dc65',
                      method: 'scheduler:registration.auto.renew.scheduler',
                      entries: [
                        {
                          caller: 'anonymous OR constructor -> handleScheduler',
                          severity: 'debug',
                          method: 'scheduler:registration.auto.renew.scheduler',
                          timestamp: '2025-05-26T06:51:40.284Z',
                          args: [
                            'Job processor registration.auto.renew.scheduler is being executed...',
                          ],
                        },
                        {
                          caller: 'anonymous OR constructor -> handleScheduler',
                          severity: 'debug',
                          method: 'scheduler:registration.auto.renew.scheduler',
                          timestamp: '2025-05-26T06:51:40.294Z',
                          args: [
                            'Job processor registration.auto.renew.scheduler was successfully executed',
                          ],
                        },
                      ],
                      startTime: '2025-05-26T06:51:40.284Z',
                      endTime: '2025-05-26T06:51:40.294Z',
                      totalTime: 10,
                      _createdAt: '2025-05-26T06:51:40.294Z',
                      instanceId: 'ad219c7b-84a5-4077-9ede-f6f9d7c4d3bd',
                      _updatedAt: '2025-05-26T06:51:40.295Z',
                    },
                  ],
                  count: 2,
                  total: 3916,
                  success: true,
                },
              },
            },
          },
        },
      },
      '400': ForbiddenErrorResponse,
      '401': AuthorizationErrorResponse,
      '404': {
        description: 'Not Found',
        content: {
          'application/json': {
            schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            examples: {
              'App not found': {
                value: { success: false, error: 'No App found by the id of: :id' },
              },
            },
          },
        },
      },
    },
    operationId: 'get-app-:id-logs',
    description: "Use this endpoint to get a specific app's logs for your workspace.",
  }),
  validator('param', type({ id: 'string' })),
  validator(
    'query',
    type({
      'method?': 'string',
      'logLevel?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
    }),
  ),
  validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
