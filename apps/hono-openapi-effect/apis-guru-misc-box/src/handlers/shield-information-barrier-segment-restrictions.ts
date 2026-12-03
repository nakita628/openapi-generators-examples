import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.optionalKey(
                      Schema.Array(ShieldInformationBarrierSegmentRestrictionSchema),
                    ),
                    limit: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
                          jsonSchemaExamples: [1000],
                        }),
                    ),
                    next_marker: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The marker for the start of the next page of results.',
                        jsonSchemaExamples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segment restrictions',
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
      description: 'Creates a shield information barrier\nsegment restriction object.',
      operationId: 'post_shield_information_barrier_segment_restrictions',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
          description:
            'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier or Segment was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment restriction',
      tags: ['Shield information barrier segment restrictions'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          type: Schema.Literal('shield_information_barrier_segment_restriction').annotate({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            jsonSchemaExamples: ['shield_information_barrier_segment_restriction'],
          }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentRestrictionSchema),
              ),
            },
          },
          description: 'Returns the shield information barrier segment\nrestriction object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment\nrestriction was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment restriction by ID',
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
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      operationId: 'delete_shield_information_barrier_segment_restrictions_id',
      responses: {
        '204': { description: 'Empty body in response' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment restriction was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment restriction by ID',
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
