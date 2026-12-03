import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  DashboardElementSchema,
  DashboardResponseSchema,
  DashboardListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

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

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'List dashboards',
      operationId: 'dashboardsList',
      responses: {
        '200': {
          description: 'Dashboards',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DashboardListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[limit]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[cursor]': Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      operationId: 'dashboardsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DashboardElementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Get dashboard',
      operationId: 'dashboardsGet',
      responses: {
        '200': {
          description: 'Dashboard',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DashboardResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      operationId: 'dashboardsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardId: Type.String() }))),
    validator('json', toStandardSchemaV1(DashboardElementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      operationId: 'dashboardsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
