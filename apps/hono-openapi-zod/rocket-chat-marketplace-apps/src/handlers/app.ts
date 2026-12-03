import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                offset: z.int().exactOptional(),
                logs: z
                  .array(
                    z.object({
                      _id: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                      method: z.string().exactOptional(),
                      entries: z
                        .array(
                          z.object({
                            caller: z.string().exactOptional(),
                            severity: z.string().exactOptional(),
                            method: z.string().exactOptional(),
                            timestamp: z.string().exactOptional(),
                            args: z.array(z.string()).exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      startTime: z.string().exactOptional(),
                      endTime: z.string().exactOptional(),
                      totalTime: z.int().exactOptional(),
                      _createdAt: z.string().exactOptional(),
                      instanceId: z.string().exactOptional(),
                      _updatedAt: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                count: z.int().exactOptional(),
                total: z.int().exactOptional(),
                success: z.boolean().exactOptional(),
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
            schema: resolver(
              z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
            ),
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
    z.object({ id: z.string().meta({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] }) }),
  ),
  validator(
    'query',
    z.object({
      method: z
        .string()
        .meta({ examples: ['app:construct'] })
        .exactOptional(),
      logLevel: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      startDate: z
        .string()
        .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
        .exactOptional(),
      endDate: z
        .string()
        .meta({ examples: ['2025-05-25T06:06:45.954Z'] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
