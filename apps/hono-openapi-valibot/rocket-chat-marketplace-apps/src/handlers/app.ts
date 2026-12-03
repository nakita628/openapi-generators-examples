import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  offset: v.pipe(v.number(), v.integer()),
                  logs: v.array(
                    v.partial(
                      v.object({
                        _id: v.string(),
                        appId: v.string(),
                        method: v.string(),
                        entries: v.array(
                          v.partial(
                            v.object({
                              caller: v.string(),
                              severity: v.string(),
                              method: v.string(),
                              timestamp: v.string(),
                              args: v.array(v.string()),
                            }),
                          ),
                        ),
                        startTime: v.string(),
                        endTime: v.string(),
                        totalTime: v.pipe(v.number(), v.integer()),
                        _createdAt: v.string(),
                        instanceId: v.string(),
                        _updatedAt: v.string(),
                      }),
                    ),
                  ),
                  count: v.pipe(v.number(), v.integer()),
                  total: v.pipe(v.number(), v.integer()),
                  success: v.boolean(),
                }),
              ),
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
            schema: resolver(v.partial(v.object({ success: v.boolean(), error: v.string() }))),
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
  validator(
    'param',
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] })),
    }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        method: v.pipe(v.string(), v.metadata({ examples: ['app:construct'] })),
        logLevel: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        startDate: v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        endDate: v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        offset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [50] }),
        ),
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
        sort: v.string(),
      }),
    ),
  ),
  validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
