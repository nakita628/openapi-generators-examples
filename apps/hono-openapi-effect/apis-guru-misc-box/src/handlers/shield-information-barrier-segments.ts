import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
} from '../components'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments',
    describeRoute({
      description:
        'Retrieves a list of shield information barrier segment objects\nfor the specified Information Barrier ID.',
      operationId: 'get_shield_information_barrier_segments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    entries: Schema.optionalKey(
                      Schema.Array(ShieldInformationBarrierSegmentSchema),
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
          description: 'Returns a paginated list of shield information barrier segment objects.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the shield information\nBarrier of given ID was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segments',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_information_barrier_id: Schema.String,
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
    '/shield_information_barrier_segments',
    describeRoute({
      description: 'Creates a shield information barrier segment.',
      operationId: 'post_shield_information_barrier_segments',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentSchema)),
            },
          },
          description: 'Returns a new shield information barrier segment object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returns an error if the shield information barrier\nwas not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there exists an shield information\nbarrier segment with same name.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the shield information barrier segment',
              jsonSchemaExamples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the shield information barrier segment',
            jsonSchemaExamples: ['Investment Banking'],
          }),
          shield_information_barrier: ShieldInformationBarrierBaseSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      description: 'Retrieves shield information barrier segment based on provided ID..',
      operationId: 'get_shield_information_barrier_segments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentSchema)),
            },
          },
          description: 'Returns the shield information barrier segment object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment with specified ID',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      description: 'Updates the shield information barrier segment based on provided ID..',
      operationId: 'put_shield_information_barrier_segments_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShieldInformationBarrierSegmentSchema)),
            },
          },
          description: 'Returns the updated shield information barrier segment object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the shield information\nBarrier Segment was not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there exists a shield information\nBarrier Segment with the same name.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update shield information barrier segment with specified ID',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The updated description for\nthe shield information barrier segment.',
              jsonSchemaExamples: [
                "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\S+/)).annotate({
              description: 'The updated name for the shield information barrier segment.',
              jsonSchemaExamples: ['Investment Banking'],
            }),
          ),
        }).annotate({
          description:
            "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      description: 'Deletes the shield information barrier segment\nbased on provided ID.',
      operationId: 'delete_shield_information_barrier_segments_id',
      responses: {
        '204': { description: 'Empty body in response' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns a `not_found` error if the shield information\nbarrier segment with specified ID was not found.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_segment_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
