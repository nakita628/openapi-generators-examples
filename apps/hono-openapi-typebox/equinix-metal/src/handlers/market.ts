import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(SpotMarketPricesListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get current spot market prices',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ facility: Type.Optional(Type.String()), plan: Type.Optional(Type.String()) }),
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
              schema: resolver(toStandardSchemaV1(SpotPricesHistoryReportSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get spot market prices for a given period of time',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          facility: Type.String(),
          plan: Type.String(),
          metro: Type.Optional(Type.String()),
          from: Type.String(),
          until: Type.String(),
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
              schema: resolver(toStandardSchemaV1(SpotMarketPricesPerMetroListSchema)),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Get current spot market prices for metros',
      tags: ['SpotMarket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ metro: Type.Optional(Type.String()), plan: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
