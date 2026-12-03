import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginatedRouteOptimizationSerializerV2ListSchema,
  RouteOptimizationSerializerV2Schema,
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

export const routeOptimizationsHandler = new Hono()
  .get(
    '/route_optimizations/',
    describeRoute({
      operationId: 'route_optimizations_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(
                toStandardSchemaV1(PaginatedRouteOptimizationSerializerV2ListSchema),
              ),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(
                toStandardSchemaV1(PaginatedRouteOptimizationSerializerV2ListSchema),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          assignees__id__in: Type.Optional(Type.String()),
          commited_at__date: Type.Optional(Type.String({ format: 'date' })),
          commited_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          commited_at__gt: Type.Optional(Type.String()),
          commited_at__gt_or_isnull: Type.Optional(Type.String()),
          commited_at__gte: Type.Optional(Type.String()),
          commited_at__gte_or_isnull: Type.Optional(Type.String()),
          commited_at__lt: Type.Optional(Type.String()),
          commited_at__lt_or_isnull: Type.Optional(Type.String()),
          commited_at__lte: Type.Optional(Type.String()),
          commited_at__lte_or_isnull: Type.Optional(Type.String()),
          completed_at__date: Type.Optional(Type.String({ format: 'date' })),
          completed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          completed_at__gt: Type.Optional(Type.String()),
          completed_at__gt_or_isnull: Type.Optional(Type.String()),
          completed_at__gte: Type.Optional(Type.String()),
          completed_at__gte_or_isnull: Type.Optional(Type.String()),
          completed_at__lt: Type.Optional(Type.String()),
          completed_at__lt_or_isnull: Type.Optional(Type.String()),
          completed_at__lte: Type.Optional(Type.String()),
          completed_at__lte_or_isnull: Type.Optional(Type.String()),
          created_at__date: Type.Optional(Type.String({ format: 'date' })),
          created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          created_at__gt: Type.Optional(Type.String()),
          created_at__gt_or_isnull: Type.Optional(Type.String()),
          created_at__gte: Type.Optional(Type.String()),
          created_at__gte_or_isnull: Type.Optional(Type.String()),
          created_at__lt: Type.Optional(Type.String()),
          created_at__lt_or_isnull: Type.Optional(Type.String()),
          created_at__lte: Type.Optional(Type.String()),
          created_at__lte_or_isnull: Type.Optional(Type.String()),
          cursor: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          failed_at__date: Type.Optional(Type.String({ format: 'date' })),
          failed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          failed_at__gt: Type.Optional(Type.String()),
          failed_at__gt_or_isnull: Type.Optional(Type.String()),
          failed_at__gte: Type.Optional(Type.String()),
          failed_at__gte_or_isnull: Type.Optional(Type.String()),
          failed_at__lt: Type.Optional(Type.String()),
          failed_at__lt_or_isnull: Type.Optional(Type.String()),
          failed_at__lte: Type.Optional(Type.String()),
          failed_at__lte_or_isnull: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          id: Type.Optional(Type.String()),
          objective: Type.Optional(
            Type.Union([
              Type.Literal('vehicles'),
              Type.Literal('transport_time'),
              Type.Literal('completion_time'),
            ]),
          ),
          objective__in: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ready_at__date: Type.Optional(Type.String({ format: 'date' })),
          ready_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          ready_at__gt: Type.Optional(Type.String()),
          ready_at__gt_or_isnull: Type.Optional(Type.String()),
          ready_at__gte: Type.Optional(Type.String()),
          ready_at__gte_or_isnull: Type.Optional(Type.String()),
          ready_at__lt: Type.Optional(Type.String()),
          ready_at__lt_or_isnull: Type.Optional(Type.String()),
          ready_at__lte: Type.Optional(Type.String()),
          ready_at__lte_or_isnull: Type.Optional(Type.String()),
          scheduled_at__date: Type.Optional(Type.String({ format: 'date' })),
          scheduled_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          scheduled_at__gt: Type.Optional(Type.String()),
          scheduled_at__gt_or_isnull: Type.Optional(Type.String()),
          scheduled_at__gte: Type.Optional(Type.String()),
          scheduled_at__gte_or_isnull: Type.Optional(Type.String()),
          scheduled_at__lt: Type.Optional(Type.String()),
          scheduled_at__lt_or_isnull: Type.Optional(Type.String()),
          scheduled_at__lte: Type.Optional(Type.String()),
          scheduled_at__lte_or_isnull: Type.Optional(Type.String()),
          started_at__date: Type.Optional(Type.String({ format: 'date' })),
          started_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          started_at__gt: Type.Optional(Type.String()),
          started_at__gt_or_isnull: Type.Optional(Type.String()),
          started_at__gte: Type.Optional(Type.String()),
          started_at__gte_or_isnull: Type.Optional(Type.String()),
          started_at__lt: Type.Optional(Type.String()),
          started_at__lt_or_isnull: Type.Optional(Type.String()),
          started_at__lte: Type.Optional(Type.String()),
          started_at__lte_or_isnull: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('started'),
              Type.Literal('ready'),
              Type.Literal('completed'),
              Type.Literal('over_quota'),
              Type.Literal('failed'),
            ]),
          ),
          state__in: Type.Optional(Type.String()),
          total_distance__gt: Type.Optional(Type.String()),
          total_distance__gte: Type.Optional(Type.String()),
          total_distance__lt: Type.Optional(Type.String()),
          total_distance__lte: Type.Optional(Type.String()),
          total_duration__gt: Type.Optional(Type.String()),
          total_duration__gte: Type.Optional(Type.String()),
          total_duration__lt: Type.Optional(Type.String()),
          total_duration__lte: Type.Optional(Type.String()),
          updated_at__date: Type.Optional(Type.String({ format: 'date' })),
          updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          updated_at__gt: Type.Optional(Type.String()),
          updated_at__gt_or_isnull: Type.Optional(Type.String()),
          updated_at__gte: Type.Optional(Type.String()),
          updated_at__gte_or_isnull: Type.Optional(Type.String()),
          updated_at__lt: Type.Optional(Type.String()),
          updated_at__lt_or_isnull: Type.Optional(Type.String()),
          updated_at__lte: Type.Optional(Type.String()),
          updated_at__lte_or_isnull: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/',
    describeRoute({
      operationId: 'route_optimizations_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/',
    describeRoute({
      operationId: 'route_optimizations_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/commit/',
    describeRoute({
      operationId: 'route_optimizations_commit_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/results/',
    describeRoute({
      operationId: 'route_optimizations_results_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/routes/',
    describeRoute({
      operationId: 'route_optimizations_routes_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/routes/',
    describeRoute({
      operationId: 'route_optimizations_routes_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/schedule/',
    describeRoute({
      operationId: 'route_optimizations_schedule_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['route_optimizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RouteOptimizationSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
