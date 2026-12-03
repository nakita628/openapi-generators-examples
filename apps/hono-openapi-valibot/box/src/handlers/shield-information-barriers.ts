import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
} from '../components'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    describeRoute({
      operationId: 'get_shield_information_barriers_id',
      summary: 'Get shield information barrier with specified ID',
      description: 'Get shield information barrier based on provided ID.',
      responses: {
        '200': {
          description: 'Returns the shield information barrier object.',
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
        },
        '404': {
          description:
            'Returns a `not_found` error if\nthe shield information barrier was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barriers'],
    }),
    validator('param', v.object({ shield_information_barrier_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barriers/change_status',
    describeRoute({
      operationId: 'post_shield_information_barriers_change_status',
      summary: 'Add changed status of shield information barrier with specified ID',
      description: 'Change status of shield information barrier with the specified ID.',
      responses: {
        '200': {
          description: 'Returns the updated shield information barrier object.',
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description:
            'Returns an error if there exists Conflicts\nwith existing information barriers.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
    '/shield_information_barriers',
    describeRoute({
      operationId: 'get_shield_information_barriers',
      summary: 'List shield information barriers',
      description:
        'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
      responses: {
        '200': {
          description:
            'Returns a paginated list of\nshield information barrier objects,\nempty list if currently no barrier.',
          content: { 'application/json': { schema: resolver(ShieldInformationBarriersSchema) } },
        },
        '404': {
          description: 'Returns a `not_found` error if could not find an enterprise using JWT.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'post_shield_information_barriers',
      summary: 'Create shield information barrier',
      description:
        'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
      responses: {
        '201': {
          description: 'Returns a new shield information barrier object.',
          content: { 'application/json': { schema: resolver(ShieldInformationBarrierSchema) } },
        },
        '400': {
          description: 'Returns an error if the enterprise is missing from the request.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returns an error when an incorrect or null enterprise is present in the request body.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Shield information barriers'],
    }),
    validator(
      'json',
      v.object({
        enterprise: v.pipe(
          EnterpriseBaseSchema,
          v.description('The `type` and `id` of enterprise this barrier is under.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
