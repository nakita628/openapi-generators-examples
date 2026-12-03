import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthorizationErrorResponse, ForbiddenErrorResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  offset: Type.Optional(Type.Integer()),
                  logs: Type.Optional(
                    Type.Array(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        appId: Type.Optional(Type.String()),
                        method: Type.Optional(Type.String()),
                        entries: Type.Optional(
                          Type.Array(
                            Type.Object({
                              caller: Type.Optional(Type.String()),
                              severity: Type.Optional(Type.String()),
                              method: Type.Optional(Type.String()),
                              timestamp: Type.Optional(Type.String()),
                              args: Type.Optional(Type.Array(Type.String())),
                            }),
                          ),
                        ),
                        startTime: Type.Optional(Type.String()),
                        endTime: Type.Optional(Type.String()),
                        totalTime: Type.Optional(Type.Integer()),
                        _createdAt: Type.Optional(Type.String()),
                        instanceId: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  count: Type.Optional(Type.Integer()),
                  total: Type.Optional(Type.Integer()),
                  success: Type.Optional(Type.Boolean()),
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
              toStandardSchemaV1(
                Type.Object({
                  success: Type.Optional(Type.Boolean()),
                  error: Type.Optional(Type.String()),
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
    toStandardSchemaV1(
      Type.Object({ id: Type.String({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] }) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        method: Type.Optional(Type.String({ examples: ['app:construct'] })),
        logLevel: Type.Optional(Type.String({ examples: ['1'] })),
        startDate: Type.Optional(Type.String({ examples: ['2025-05-25T06:06:45.954Z'] })),
        endDate: Type.Optional(Type.String({ examples: ['2025-05-25T06:06:45.954Z'] })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
