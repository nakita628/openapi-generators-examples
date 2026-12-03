import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment\nrestriction was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_restriction_id: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_restriction_id: Schema.String }),
      ),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionsSchema),
              ),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_segment_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier or segment was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('shield_information_barrier_segment_restriction').annotate({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            jsonSchemaExamples: ['shield_information_barrier_segment_restriction'],
          }),
          shield_information_barrier: Schema.optionalKey(ShieldInformationBarrierBaseSchema),
          shield_information_barrier_segment: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                jsonSchemaExamples: ['1910967'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('shield_information_barrier_segment').annotate({
                description: 'The type of the shield barrier segment for this member.',
                jsonSchemaExamples: ['shield_information_barrier_segment'],
              }),
            ),
          }).annotate({
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          }),
          restricted_segment: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID reference of the restricted\nshield information barrier segment.',
                jsonSchemaExamples: ['1910967'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('shield_information_barrier_segment').annotate({
                description: 'The type of the restricted shield\ninformation barrier segment.',
                jsonSchemaExamples: ['shield_information_barrier_segment'],
              }),
            ),
          }).annotate({
            description:
              'The `type` and `id` of the restricted\nshield information barrier segment.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
