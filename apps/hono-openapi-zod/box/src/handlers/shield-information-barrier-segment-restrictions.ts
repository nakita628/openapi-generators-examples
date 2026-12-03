import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ shield_information_barrier_segment_restriction_id: z.string() })),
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
    validator('param', z.object({ shield_information_barrier_segment_restriction_id: z.string() })),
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
      z.object({
        type: z
          .literal('shield_information_barrier_segment_restriction')
          .meta({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
