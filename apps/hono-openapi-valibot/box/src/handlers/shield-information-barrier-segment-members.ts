import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ shield_information_barrier_segment_member_id: v.string() })),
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
    validator('param', v.object({ shield_information_barrier_segment_member_id: v.string() })),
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
      v.object({
        shield_information_barrier_segment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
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
      v.object({
        type: v.optional(
          v.pipe(
            v.literal('shield_information_barrier_segment_member'),
            v.description('A type of the shield barrier segment member.'),
            v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
          ),
        ),
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the\nrequesting shield information barrier segment.',
                ),
                v.metadata({ examples: ['432554'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the\nrequested shield information barrier segment.',
          ),
        ),
        user: v.pipe(UserBaseSchema, v.description('User to which restriction will be applied.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
