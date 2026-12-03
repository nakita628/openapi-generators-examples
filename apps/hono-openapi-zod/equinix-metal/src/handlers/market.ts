import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(SpotMarketPricesListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get current spot market prices',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      z.object({ facility: z.string().exactOptional(), plan: z.string().exactOptional() }),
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
          content: { 'application/json': { schema: resolver(SpotPricesHistoryReportSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get spot market prices for a given period of time',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      z.object({
        facility: z.string(),
        plan: z.string(),
        metro: z.string().exactOptional(),
        from: z.string(),
        until: z.string(),
      }),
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
          content: { 'application/json': { schema: resolver(SpotMarketPricesPerMetroListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get current spot market prices for metros',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      z.object({ metro: z.string().exactOptional(), plan: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
