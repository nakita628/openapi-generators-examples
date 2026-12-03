import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ shield_information_barrier_segment_restriction_id: v.string() })),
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
    validator('param', v.object({ shield_information_barrier_segment_restriction_id: v.string() })),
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
      v.object({
        type: v.pipe(
          v.literal('shield_information_barrier_segment_restriction'),
          v.description('The type of the shield barrier segment\nrestriction for this member.'),
          v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
        ),
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the requesting\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the requested\nshield information barrier segment.',
          ),
        ),
        restricted_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the restricted\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the restricted shield\ninformation barrier segment.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the restricted\nshield information barrier segment.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
