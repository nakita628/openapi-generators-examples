import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, ShieldInformationBarrierSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers',
    describeRoute({
      description:
        'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
      operationId: 'get_shield_information_barriers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  entries: z.array(ShieldInformationBarrierSchema).exactOptional(),
                  limit: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
                      examples: [1000],
                    })
                    .exactOptional(),
                  next_marker: z
                    .string()
                    .meta({
                      description: 'The marker for the start of the next page of results.',
                      examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Returns a paginated list of\nshield information barrier objects,\nempty list if currently no barrier.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns a `not_found` error if could not find an enterprise using JWT.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barriers',
      tags: ['Shield information barriers'],
    }),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers',
    describeRoute({
      description:
        'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
      operationId: 'post_shield_information_barriers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
          description: 'Returns a new shield information barrier object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the enterprise was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier',
      tags: ['Shield information barriers'],
    }),
    validator('json', ShieldInformationBarrierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    describeRoute({
      description: 'Change status of shield information barrier with the specified ID.',
      operationId: 'post_shield_information_barriers_change_status',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
          description: 'Returns the updated shield information barrier object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier was not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if there exists Conflicts\nwith existing information barriers.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add changed status of shield information barrier with specified ID',
      tags: ['Shield information barriers'],
    }),
    validator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the shield information barrier.',
            examples: ['1910967'],
          }),
        status: z
          .enum(['pending', 'disabled'])
          .meta({
            description: 'The desired status for the shield information barrier.',
            examples: ['pending'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    describeRoute({
      description: 'Get shield information barrier based on provided ID..',
      operationId: 'get_shield_information_barriers_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
          description: 'Returns the shield information barrier object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if\nthe shield information barrier was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier with specified ID',
      tags: ['Shield information barriers'],
    }),
    validator('param', z.object({ shield_information_barrier_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
