import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'entries?': type(ShieldInformationBarrierSegmentSchema).array(),
                  'limit?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
                    ),
                  'next_marker?': type('string').describe(
                    'The marker for the start of the next page of results.',
                  ),
                }),
              ),
            },
          },
          description: 'Returns a paginated list of shield information barrier segment objects.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the shield information\nBarrier of given ID was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier segments',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'query',
      type({
        shield_information_barrier_id: 'string',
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
    '/shield_information_barrier_segments',
    describeRoute({
      description: 'Creates a shield information barrier segment.',
      operationId: 'post_shield_information_barrier_segments',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentSchema) },
          },
          description: 'Returns a new shield information barrier segment object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the shield information barrier\nwas not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if there exists an shield information\nbarrier segment with same name.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier segment',
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'json',
      type({
        'description?': type('string').describe(
          'Description of the shield information barrier segment',
        ),
        name: type('string').describe('Name of the shield information barrier segment'),
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
      }),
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
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentSchema) },
          },
          description: 'Returns the shield information barrier segment object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier segment was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier segment with specified ID',
      tags: ['Shield information barrier segments'],
    }),
    validator('param', type({ shield_information_barrier_segment_id: 'string' })),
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
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentSchema) },
          },
          description: 'Returns the updated shield information barrier segment object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the shield information\nBarrier Segment was not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if there exists a shield information\nBarrier Segment with the same name.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update shield information barrier segment with specified ID',
      tags: ['Shield information barrier segments'],
    }),
    validator('param', type({ shield_information_barrier_segment_id: 'string' })),
    validator(
      'json',
      type({
        'description?': type('string | null').describe(
          'The updated description for\nthe shield information barrier segment.',
        ),
        'name?': type('string')
          .and(/\S+/)
          .describe('The updated name for the shield information barrier segment.'),
      }).describe(
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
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
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the shield information\nbarrier segment with specified ID was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete shield information barrier segment',
      tags: ['Shield information barrier segments'],
    }),
    validator('param', type({ shield_information_barrier_segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
