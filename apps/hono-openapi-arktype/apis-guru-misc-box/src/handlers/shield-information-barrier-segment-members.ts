import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'entries?': type(ShieldInformationBarrierSegmentMemberSchema).array(),
                  'limit?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
                    ),
                  'next_marker?': type('string').describe(
                    'The marker for the start of the next page of results.',
                  ),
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
      type({
        'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: type({
          'id?': type('string').describe(
            'The ID reference of the\nrequesting shield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the shield barrier segment for this member.',
          ),
        }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
        'type?': type("'shield_information_barrier_segment_member'").describe(
          '-| A type of the shield barrier segment member.',
        ),
        user: type(UserBaseSchema).and(
          type('unknown').describe(
            'The `type` and `id` of the requested shield information barrier segment Member.',
          ),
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
    validator('param', type({ shield_information_barrier_segment_member_id: 'string' })),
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
    validator('param', type({ shield_information_barrier_segment_member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
