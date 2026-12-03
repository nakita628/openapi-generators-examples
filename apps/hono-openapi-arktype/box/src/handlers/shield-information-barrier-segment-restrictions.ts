import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
  ShieldInformationBarrierSegmentRestrictionsSchema,
} from '../components'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_restrictions_id',
      summary: 'Get shield information barrier segment restriction by ID',
      description:
        'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
      responses: {
        '200': {
          description: 'Returns the shield information barrier segment\nrestriction object.',
          content: {
            'application/json': {
              schema: resolver(ShieldInformationBarrierSegmentRestrictionSchema),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment\nrestriction was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator('param', type({ shield_information_barrier_segment_restriction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      operationId: 'delete_shield_information_barrier_segment_restrictions_id',
      summary: 'Delete shield information barrier segment restriction by ID',
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      responses: {
        '204': { description: 'Empty body in response.' },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment restriction was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator('param', type({ shield_information_barrier_segment_restriction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions',
    describeRoute({
      operationId: 'get_shield_information_barrier_segment_restrictions',
      summary: 'List shield information barrier segment restrictions',
      description:
        'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
      responses: {
        '200': {
          description:
            'Returns a paginated list of\nshield information barrier segment restriction objects.',
          content: {
            'application/json': {
              schema: resolver(ShieldInformationBarrierSegmentRestrictionsSchema),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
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
    '/shield_information_barrier_segment_restrictions',
    describeRoute({
      operationId: 'post_shield_information_barrier_segment_restrictions',
      summary: 'Create shield information barrier segment restriction',
      description: 'Creates a shield information barrier\nsegment restriction object.',
      responses: {
        '201': {
          description:
            'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
          content: {
            'application/json': {
              schema: resolver(ShieldInformationBarrierSegmentRestrictionSchema),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier or segment was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'json',
      type({
        type: type("'shield_information_barrier_segment_restriction'").describe(
          'The type of the shield barrier segment\nrestriction for this member.',
        ),
        'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: type({
          'id?': type('string').describe(
            'The ID reference of the requesting\nshield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the shield barrier segment for this member.',
          ),
        }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
        restricted_segment: type({
          'id?': type('string').describe(
            'The ID reference of the restricted\nshield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the restricted shield\ninformation barrier segment.',
          ),
        }).describe('The `type` and `id` of the restricted\nshield information barrier segment.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
