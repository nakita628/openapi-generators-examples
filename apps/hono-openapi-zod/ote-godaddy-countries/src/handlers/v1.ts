import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArrayOfCountrySchema,
  ArrayOfCountrySummarySchema,
  ErrorSchema,
  ErrorLimitSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    describeRoute({
      description: 'Authorization is not required',
      operationId: 'getCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ArrayOfCountrySummarySchema) } },
          description: 'Request was successful',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'marketId is required<br>regionTypeId is not a valid integer<br>regionName is required when regionTypeId is provided<br>regionTypeId is required when regionName is provided',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves summary country information for the provided marketId and filters',
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        marketId: z.string(),
        regionTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        regionName: z.string().exactOptional(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    describeRoute({
      description: 'Authorization is not required',
      operationId: 'getCountry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ArrayOfCountrySchema) } },
          description: 'Request was successful',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Country not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'marketId is required',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorLimitSchema) } },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves country and summary state information for provided countryKey',
      tags: ['v1'],
    }),
    validator('param', z.object({ countryKey: z.string() })),
    validator(
      'query',
      z.object({
        marketId: z.string(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
