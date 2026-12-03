import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountUnauthorizedSchema,
  AvailableNumbersSchema,
  CountrySchema,
  NumberDetailsSchema,
  NumberDetailsUpdateSchema,
  ResponseSchema,
  Response420Schema,
  UnauthorizedSchema,
} from '../components'

export const numberHandler = new Hono()
  .post(
    '/number/buy',
    describeRoute({
      description: 'Request to purchase a specific inbound number.',
      operationId: 'buyANumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponseSchema) },
            'text/xml': { schema: resolver(ResponseSchema) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(UnauthorizedSchema) },
            'text/xml': { schema: resolver(UnauthorizedSchema) },
          },
          description: 'Unauthorized',
        },
        '420': {
          content: {
            'application/json': { schema: resolver(Response420Schema) },
            'text/xml': { schema: resolver(Response420Schema) },
          },
          description: 'Action failed',
        },
      },
      summary: 'Buy a number',
    }),
    validator('form', NumberDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number/cancel',
    describeRoute({
      description: 'Cancel your subscription for a specific inbound number.',
      operationId: 'cancelANumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponseSchema) },
            'text/xml': { schema: resolver(ResponseSchema) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(UnauthorizedSchema) },
            'text/xml': { schema: resolver(UnauthorizedSchema) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Cancel a number',
    }),
    validator('form', NumberDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number/search',
    describeRoute({
      description: 'Retrieve inbound numbers that are available for the specified country.',
      operationId: 'getAvailableNumbers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AvailableNumbersSchema) },
            'text/xml': { schema: resolver(AvailableNumbersSchema) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(AccountUnauthorizedSchema) },
            'text/xml': { schema: resolver(AccountUnauthorizedSchema) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Search available numbers',
    }),
    validator(
      'query',
      z.object({
        country: CountrySchema,
        type: z.enum(['landline', 'mobile-lvn', 'landline-toll-free']).exactOptional(),
        pattern: z.string().exactOptional(),
        search_pattern: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .default(0)
          .exactOptional(),
        features: z
          .enum(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE'])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number/update',
    describeRoute({
      description: 'Change the behaviour of a number that you own.',
      operationId: 'updateANumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponseSchema) },
            'text/xml': { schema: resolver(ResponseSchema) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(UnauthorizedSchema) },
            'text/xml': { schema: resolver(UnauthorizedSchema) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Update a number',
    }),
    validator('form', NumberDetailsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
