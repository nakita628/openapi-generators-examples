import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
} from '../components'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_segments_id',
      summary: 'Get shield information barrier segment with specified ID',
      description: 'Retrieves shield information barrier segment based on provided ID..',
      responses: {
        '200': {
          description: 'Returns the shield information barrier segment object.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentSchema) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier segment was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segments'],
    }),
    validator('param', type({ shield_information_barrier_segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      operationId: 'put_shield_information_barrier_segments_id',
      summary: 'Update shield information barrier segment with specified ID',
      description: 'Updates the shield information barrier segment based on provided ID..',
      responses: {
        '200': {
          description: 'Returns the updated shield information barrier segment object.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentSchema) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the shield information\nBarrier Segment was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description:
            'Returns an error if there exists a shield information\nBarrier Segment with the same name.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segments'],
    }),
    validator('param', type({ shield_information_barrier_segment_id: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .and(/\S+/)
          .describe('The updated name for the shield information barrier segment.'),
        'description?': type('string | null').describe(
          'The updated description for\nthe shield information barrier segment.',
        ),
      }).describe(
        "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    describeRoute({
      operationId: 'delete_shield_information_barrier_segments_id',
      summary: 'Delete shield information barrier segment',
      description: 'Deletes the shield information barrier segment\nbased on provided ID.',
      responses: {
        '204': { description: 'Empty body in response.' },
        '404': {
          description:
            'Returns a `not_found` error if the shield information\nbarrier segment with specified ID was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segments'],
    }),
    validator('param', type({ shield_information_barrier_segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments',
    describeRoute({
      operationId: 'get_shield_information_barrier_segments',
      summary: 'List shield information barrier segments',
      description:
        'Retrieves a list of shield information barrier segment objects\nfor the specified Information Barrier ID.',
      responses: {
        '200': {
          description: 'Returns a paginated list of shield information barrier segment objects.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentsSchema) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the shield information\nBarrier of given ID was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'post_shield_information_barrier_segments',
      summary: 'Create shield information barrier segment',
      description: 'Creates a shield information barrier segment.',
      responses: {
        '201': {
          description: 'Returns a new shield information barrier segment object.',
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierSegmentSchema) },
          },
        },
        '404': {
          description: 'Returns an error if the shield information barrier\nwas not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description:
            'Returns an error if there exists an shield information \nbarrier segment with same name.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barrier segments'],
    }),
    validator(
      'json',
      type({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: type('string').describe('Name of the shield information barrier segment.'),
        'description?': type('string').describe(
          'Description of the shield information barrier segment.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
