import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  UserBaseSchema,
} from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members',
    describeRoute({
      description:
        'Lists shield information barrier segment members\nbased on provided segment IDs.',
      operationId: 'get_shield_information_barrier_segment_members',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  entries: z.array(ShieldInformationBarrierSegmentMemberSchema).exactOptional(),
                  limit: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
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
            'Returns a paginated list of\nshield information barrier segment member objects.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segment members',
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'query',
      z.object({
        shield_information_barrier_segment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segment_members',
    describeRoute({
      description: 'Creates a new shield information barrier segment member.',
      operationId: 'post_shield_information_barrier_segment_members',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentMemberSchema) },
          },
          description: 'Returns a new shield information barrier segment Member object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the\nshield information barrier or Segment was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment member',
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'json',
      z.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
        shield_information_barrier_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                examples: ['432554'],
              })
              .exactOptional(),
            type: z
              .literal('shield_information_barrier_segment')
              .meta({
                description: 'The type of the shield barrier segment for this member.',
                examples: ['shield_information_barrier_segment'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          }),
        type: z
          .literal('shield_information_barrier_segment_member')
          .meta({
            description: '-| A type of the shield barrier segment member.',
            examples: ['shield_information_barrier_segment_member'],
          })
          .exactOptional(),
        user: z.intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment Member.',
            }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      description: 'Retrieves a shield information barrier\nsegment member by its ID.',
      operationId: 'get_shield_information_barrier_segment_members_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentMemberSchema) },
          },
          description: 'Returns the shield information barrier segment member object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if\nthe shield information barrier segment member was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment member by ID',
      tags: ['Shield information barrier segment members'],
    }),
    validator('param', z.object({ shield_information_barrier_segment_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
      operationId: 'delete_shield_information_barrier_segment_members_id',
      responses: {
        '204': {
          description: 'Returns an empty response if the\nsegment member was deleted successfully.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment member was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment member by ID',
      tags: ['Shield information barrier segment members'],
    }),
    validator('param', z.object({ shield_information_barrier_segment_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
