import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
} from '../components'

export const shieldInformationBarrierReportsHandler = new Hono()
  .get(
    '/shield_information_barrier_reports',
    describeRoute({
      description: 'Lists shield information barrier reports with specific IDs.',
      operationId: 'get_shield_information_barrier_reports',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'entries?': type(ShieldInformationBarrierReportSchema)
                    .array()
                    .describe('A list of shield barrier reports.'),
                  'limit?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
                    ),
                  'next_marker?': type('string').describe(
                    'The marker for the start of the next page of results.',
                  ),
                }),
              ),
            },
          },
          description: 'Returns a paginated list of shield information barrier report objects.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List shield information barrier reports',
      tags: ['Shield information barrier reports'],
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
    '/shield_information_barrier_reports',
    describeRoute({
      description: 'Creates a shield information barrier report for a given barrier.',
      operationId: 'post_shield_information_barrier_reports',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierReportSchema) },
          },
          description: 'Returns the shield information barrier report information object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if\nthe shield information barrier report was not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `conflict` error if a\nshield information barrier report is currently being created.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create shield information barrier report',
      tags: ['Shield information barrier reports'],
    }),
    validator('json', ShieldInformationBarrierReferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    describeRoute({
      description: 'Retrieves a shield information barrier report by its ID.',
      operationId: 'get_shield_information_barrier_reports_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ShieldInformationBarrierReportSchema) },
          },
          description: 'Returns the  shield information barrier report object.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns a `not_found` error if the\nshield information barrier Report was not found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shield information barrier report by ID',
      tags: ['Shield information barrier reports'],
    }),
    validator('param', type({ shield_information_barrier_report_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
