import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ shield_information_barrier_segment_member_id: 'string' })),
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
    validator('param', type({ shield_information_barrier_segment_member_id: 'string' })),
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
      type({
        shield_information_barrier_segment_id: 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      type({
        'type?': type("'shield_information_barrier_segment_member'").describe(
          'A type of the shield barrier segment member.',
        ),
        'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: type({
          'id?': type('string').describe(
            'The ID reference of the\nrequesting shield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the shield barrier segment for this member.',
          ),
        }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
        user: UserBaseSchema.describe('User to which restriction will be applied.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
