import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
} from '../components'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions',
    describeRoute({
      description:
        'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
      operationId: 'get_shield_information_barrier_segment_restrictions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    entries: v.array(ShieldInformationBarrierSegmentRestrictionSchema),
                    limit: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
                      ),
                      v.metadata({ examples: [1000] }),
                    ),
                    next_marker: v.pipe(
                      v.string(),
                      v.description('The marker for the start of the next page of results.'),
                      v.metadata({
                        examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Returns a paginated list of\nshield information barrier segment restriction objects.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segment restrictions',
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
      description: 'Creates a shield information barrier\nsegment restriction object.',
      operationId: 'post_shield_information_barrier_segment_restrictions',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(ShieldInformationBarrierSegmentRestrictionSchema),
            },
          },
          description:
            'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier or Segment was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment restriction',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'json',
      v.object({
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
        type: v.pipe(
          v.literal('shield_information_barrier_segment_restriction'),
          v.description('The type of the shield barrier segment\nrestriction for this member.'),
          v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      description:
        'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
      operationId: 'get_shield_information_barrier_segment_restrictions_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ShieldInformationBarrierSegmentRestrictionSchema),
            },
          },
          description: 'Returns the shield information barrier segment\nrestriction object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment\nrestriction was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment restriction by ID',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator('param', v.object({ shield_information_barrier_segment_restriction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    describeRoute({
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      operationId: 'delete_shield_information_barrier_segment_restrictions_id',
      responses: {
        '204': { description: 'Empty body in response' },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment restriction was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment restriction by ID',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator('param', v.object({ shield_information_barrier_segment_restriction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
