import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  entries: z
                    .array(ShieldInformationBarrierSegmentRestrictionSchema)
                    .exactOptional(),
                  limit: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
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
      z.object({
        shield_information_barrier_segment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
      z.object({
        restricted_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the restricted\nshield information barrier segment.',
                examples: ['1910967'],
              })
              .exactOptional(),
            type: z
              .literal('shield_information_barrier_segment')
              .meta({
                description: 'The type of the restricted shield\ninformation barrier segment.',
                examples: ['shield_information_barrier_segment'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The `type` and `id` of the restricted\nshield information barrier segment.',
          }),
        shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
        shield_information_barrier_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                examples: ['1910967'],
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
              'The `type` and `id` of the requested\nshield information barrier segment.',
          }),
        type: z
          .literal('shield_information_barrier_segment_restriction')
          .meta({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
          }),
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
    validator('param', z.object({ shield_information_barrier_segment_restriction_id: z.string() })),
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
    validator('param', z.object({ shield_information_barrier_segment_restriction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
