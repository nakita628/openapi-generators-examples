import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  logs: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        appId: Schema.optionalKey(Schema.String),
                        method: Schema.optionalKey(Schema.String),
                        entries: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              caller: Schema.optionalKey(Schema.String),
                              severity: Schema.optionalKey(Schema.String),
                              method: Schema.optionalKey(Schema.String),
                              timestamp: Schema.optionalKey(Schema.String),
                              args: Schema.optionalKey(Schema.Array(Schema.String)),
                            }),
                          ),
                        ),
                        startTime: Schema.optionalKey(Schema.String),
                        endTime: Schema.optionalKey(Schema.String),
                        totalTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        _createdAt: Schema.optionalKey(Schema.String),
                        instanceId: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  success: Schema.optionalKey(Schema.Boolean),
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  success: Schema.optionalKey(Schema.Boolean),
                  error: Schema.optionalKey(Schema.String),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          jsonSchemaExamples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'],
        }),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        method: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] }),
        ),
        logLevel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        startDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
        ),
        endDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
        ),
        offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [50] }),
        ),
        count: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [10] }),
        ),
        sort: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
