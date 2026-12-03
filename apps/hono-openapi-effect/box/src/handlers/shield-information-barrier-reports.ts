import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
  ShieldInformationBarrierReportsSchema,
} from '../components'

export const shieldInformationBarrierReportsHandler = new Hono()
  .get(
    '/shield_information_barrier_reports',
    describeRoute({
      operationId: 'get_shield_information_barrier_reports',
      summary: 'List shield information barrier reports',
      description: 'Lists shield information barrier reports.',
      responses: {
        '200': {
          description: 'Returns a paginated list of shield information barrier report objects.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShieldInformationBarrierReportsSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the Shield Information Barrier could not be found.',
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
      tags: ['Shield information barrier reports'],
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
    '/shield_information_barrier_reports',
    describeRoute({
      operationId: 'post_shield_information_barrier_reports',
      summary: 'Create shield information barrier report',
      description: 'Creates a shield information barrier report for a given barrier.',
      responses: {
        '201': {
          description: 'Returns the shield information barrier report information object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShieldInformationBarrierReportSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if\nthe shield information barrier report was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns a `conflict` error if a\nshield information barrier report is currently being created.',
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
      tags: ['Shield information barrier reports'],
    }),
    validator('json', Schema.toStandardSchemaV1(ShieldInformationBarrierReferenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    describeRoute({
      operationId: 'get_shield_information_barrier_reports_id',
      summary: 'Get shield information barrier report by ID',
      description: 'Retrieves a shield information barrier report by its ID.',
      responses: {
        '200': {
          description: 'Returns the  shield information barrier report object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShieldInformationBarrierReportSchema)),
            },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the\nshield information barrier Report was not found.',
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
      tags: ['Shield information barrier reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ shield_information_barrier_report_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
