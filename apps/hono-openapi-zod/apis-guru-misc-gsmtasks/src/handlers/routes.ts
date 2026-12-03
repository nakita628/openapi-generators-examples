import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LocationTypeEnumSchema,
  PaginatedRouteListSchema,
  PatchedRouteSchema,
  RouteSchema,
} from '../components'

export const routesHandler = new Hono()
  .get(
    '/routes/',
    describeRoute({
      operationId: 'routes_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedRouteListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['routes'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        code: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routes/',
    describeRoute({
      operationId: 'routes_create',
      responses: {
        '201': {
          content: { 'application/json; version=2.4.13': { schema: resolver(RouteSchema) } },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['routes'],
    }),
    validator('json', RouteSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        assignee: z.url().exactOptional(),
        code: z.string().max(100),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        description: z.string().exactOptional(),
        end_location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        start_location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/routes/:id/',
    describeRoute({
      operationId: 'routes_retrieve',
      responses: {
        '200': {
          content: { 'application/json; version=2.4.13': { schema: resolver(RouteSchema) } },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['routes'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/routes/:id/',
    describeRoute({
      operationId: 'routes_update',
      responses: {
        '200': {
          content: { 'application/json; version=2.4.13': { schema: resolver(RouteSchema) } },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['routes'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', RouteSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        assignee: z.url().exactOptional(),
        code: z.string().max(100),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        description: z.string().exactOptional(),
        end_location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        start_location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/routes/:id/',
    describeRoute({
      operationId: 'routes_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['routes'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/routes/:id/',
    describeRoute({
      operationId: 'routes_partial_update',
      responses: {
        '200': {
          content: { 'application/json; version=2.4.13': { schema: resolver(RouteSchema) } },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['routes'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', PatchedRouteSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        assignee: z.url().exactOptional(),
        code: z.string().max(100).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        description: z.string().exactOptional(),
        end_location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        start_location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
