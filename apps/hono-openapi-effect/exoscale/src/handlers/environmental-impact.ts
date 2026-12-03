import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ImpactBreakdownSchema,
  ImpactValueWithUnitSchema,
  ImpactErrorResponseSchema,
} from '../components'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    describeRoute({
      tags: [],
      responses: {
        '200': {
          description: 'Impact estimate',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    impact: Schema.Record(Schema.String, ImpactValueWithUnitSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request (e.g. product does not exist)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImpactErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImpactErrorResponseSchema)),
            },
          },
        },
      },
      description: '',
      summary: 'Return an estimate of the impact of a given usage',
      operationId: 'get-impact-estimate',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    describeRoute({
      tags: [],
      responses: {
        '200': {
          description: 'Environmental impact report',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImpactBreakdownSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request (e.g. to date before from date)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImpactErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImpactErrorResponseSchema)),
            },
          },
        },
      },
      description: '',
      summary: 'Return an environmental impact report for the given period',
      operationId: 'get-impact-report',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
