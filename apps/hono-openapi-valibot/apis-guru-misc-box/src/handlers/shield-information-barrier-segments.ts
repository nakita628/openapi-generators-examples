import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    entries: v.array(ShieldInformationBarrierSegmentSchema),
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
      v.object({
        shield_information_barrier_id: v.string(),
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
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the shield information barrier segment'),
            v.metadata({
              examples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shield information barrier segment'),
          v.metadata({ examples: ['Investment Banking'] }),
        ),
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
    validator('param', v.object({ shield_information_barrier_segment_id: v.string() })),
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
    validator('param', v.object({ shield_information_barrier_segment_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            description: v.pipe(
              v.nullable(v.string()),
              v.description('The updated description for\nthe shield information barrier segment.'),
              v.metadata({
                examples: [
                  "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
                ],
              }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.regex(/\S+/)),
              v.description('The updated name for the shield information barrier segment.'),
              v.metadata({ examples: ['Investment Banking'] }),
            ),
          }),
        ),
        v.description(
          "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
        ),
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
    validator('param', v.object({ shield_information_barrier_segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
