import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, ShieldInformationBarrierSchema } from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers',
    describeRoute({
      description:
        'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
      operationId: 'get_shield_information_barriers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    entries: v.array(ShieldInformationBarrierSchema),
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
                        'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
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
            'Returns a paginated list of\nshield information barrier objects,\nempty list if currently no barrier.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns a `not_found` error if could not find an enterprise using JWT.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barriers',
      tags: ['Shield information barriers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers',
    describeRoute({
      description:
        'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
      operationId: 'post_shield_information_barriers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
          description: 'Returns a new shield information barrier object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the enterprise was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier',
      tags: ['Shield information barriers'],
    }),
    validator('json', ShieldInformationBarrierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    describeRoute({
      description: 'Change status of shield information barrier with the specified ID.',
      operationId: 'post_shield_information_barriers_change_status',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
          description: 'Returns the updated shield information barrier object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier was not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if there exists Conflicts\nwith existing information barriers.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add changed status of shield information barrier with specified ID',
      tags: ['Shield information barriers'],
    }),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the shield information barrier.'),
          v.metadata({ examples: ['1910967'] }),
        ),
        status: v.pipe(
          v.picklist(['pending', 'disabled']),
          v.description('The desired status for the shield information barrier.'),
          v.metadata({ examples: ['pending'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    describeRoute({
      description: 'Get shield information barrier based on provided ID..',
      operationId: 'get_shield_information_barriers_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
          description: 'Returns the shield information barrier object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if\nthe shield information barrier was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier with specified ID',
      tags: ['Shield information barriers'],
    }),
    validator('param', v.object({ shield_information_barrier_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
