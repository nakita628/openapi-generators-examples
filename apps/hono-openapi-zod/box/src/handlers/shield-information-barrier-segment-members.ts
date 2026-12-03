import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../components'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_members_id',
      summary: 'Get shield information barrier segment member by ID',
      description: 'Retrieves a shield information barrier\nsegment member by its ID.',
      responses: {
        '200': {
          description: 'Returns the shield information barrier segment member object.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentMemberSchema) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if\nthe shield information barrier segment member was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment members'],
    }),
    validator('param', z.object({ shield_information_barrier_segment_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    describeRoute({
      operationId: 'delete_shield_information_barrier_segment_members_id',
      summary: 'Delete shield information barrier segment member by ID',
      description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
      responses: {
        '204': {
          description: 'Returns an empty response if the\nsegment member was deleted successfully.',
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment member was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment members'],
    }),
    validator('param', z.object({ shield_information_barrier_segment_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_members',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_members',
      summary: 'List shield information barrier segment members',
      description:
        'Lists shield information barrier segment members\nbased on provided segment IDs.',
      responses: {
        '200': {
          description:
            'Returns a paginated list of\nshield information barrier segment member objects.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentMembersSchema) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'post_shield_information_barrier_segment_members',
      summary: 'Create shield information barrier segment member',
      description: 'Creates a new shield information barrier segment member.',
      responses: {
        '201': {
          description: 'Returns a new shield information barrier segment member object.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentMemberSchema) },
          },
        },
        '404': {
          description:
            'Returns an error if the\nshield information barrier or segment was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment members'],
    }),
    validator(
      'json',
      z.object({
        type: z
          .literal('shield_information_barrier_segment_member')
          .meta({
            description: 'A type of the shield barrier segment member.',
            examples: ['shield_information_barrier_segment_member'],
          })
          .exactOptional(),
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
        user: UserBaseSchema.meta({ description: 'User to which restriction will be applied.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
