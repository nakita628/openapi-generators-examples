import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConnectionSchema, ConnectionLogSchema, ConnectionSourceSchema } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  connections: z.array(ConnectionSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'connections',
        },
      },
      summary: 'Get connections without a user',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id_connection/logs',
    describeRoute({
      description: 'Get logs about connections.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  connectionlogs: z.array(ConnectionLogSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'connectionlogs',
        },
      },
      summary: 'Get connection logs',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        period: z.string().exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_connector: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        connector_uuid: z.string().exactOptional(),
        error: z.string().exactOptional(),
        id_source: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id_connection/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  sources: z.array(ConnectionSourceSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'sources',
        },
      },
      summary: 'Get connection sources',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connections/:id_connection/sources/:id_source',
    describeRoute({
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSourceSchema) } },
          description: 'Successful PUT on ConnectionSource resource',
        },
      },
      summary: 'Update connection source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ background: z.stringbool().exactOptional(), expand: z.string().exactOptional() }),
    ),
    validator(
      'form',
      z.object({
        disabled: z
          .stringbool()
          .meta({ description: 'to enable or disable connector source' })
          .exactOptional(),
        force: z
          .stringbool()
          .meta({
            description: "whether to force the synchronization on the source if it's in error",
          })
          .exactOptional(),
        synchronize: z
          .stringbool()
          .meta({
            description: "whether to force a synchronization on the source if it's not disabled",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/:id_connection/sources/:id_source',
    describeRoute({
      description:
        'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSourceSchema) } },
          description: 'Successful POST on ConnectionSource resource',
        },
      },
      summary: '"',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ background: z.stringbool().exactOptional(), expand: z.string().exactOptional() }),
    ),
    validator(
      'form',
      z.object({
        disabled: z
          .stringbool()
          .meta({ description: 'to enable or disable connector source' })
          .exactOptional(),
        synchronize: z
          .stringbool()
          .meta({
            description: "whether to force a synchronization on the source if it's not disabled",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:id_connection/sources/:id_source',
    describeRoute({
      description:
        'This will make it so the specified source will not be synchronized anymore.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionSourceSchema) } },
          description: 'Successful DELETE on ConnectionSource resource',
        },
      },
      summary: 'Disable a connection source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      z.object({
        id_connection: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
