import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        country: CountrySchema,
        type: v.optional(v.picklist(['landline', 'mobile-lvn', 'landline-toll-free'])),
        pattern: v.optional(v.string()),
        search_pattern: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        features: v.optional(
          v.picklist(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE']),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        index: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
