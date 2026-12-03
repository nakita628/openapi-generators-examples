import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    describeRoute({
      description: 'Get Equinix Metal current spot market prices.',
      operationId: 'findSpotMarketPrices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpotMarketPricesListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get current spot market prices',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facility: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/history',
    describeRoute({
      description:
        'Get spot market prices for a given plan and facility in a fixed period of time\n\n*Note: In the `200` response, the property `datapoints` contains arrays of `[float, integer]`.*',
      operationId: 'findSpotMarketPricesHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpotPricesHistoryReportSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get spot market prices for a given period of time',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facility: Schema.String,
          plan: Schema.String,
          metro: Schema.optionalKey(Schema.String),
          from: Schema.String,
          until: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/metros',
    describeRoute({
      description: 'Get Equinix Metal current spot market prices for all metros.',
      operationId: 'findMetroSpotMarketPrices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpotMarketPricesPerMetroListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get current spot market prices for metros',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metro: Schema.optionalKey(Schema.String),
          plan: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
