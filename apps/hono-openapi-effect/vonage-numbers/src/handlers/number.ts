import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnauthorizedSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
        '420': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Response420Schema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Response420Schema)) },
          },
          description: 'Action failed',
        },
      },
      summary: 'Buy a number',
    }),
    validator('form', Schema.toStandardSchemaV1(NumberDetailsSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnauthorizedSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Cancel a number',
    }),
    validator('form', Schema.toStandardSchemaV1(NumberDetailsSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AvailableNumbersSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(AvailableNumbersSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUnauthorizedSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(AccountUnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Search available numbers',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: CountrySchema,
          type: Schema.optionalKey(
            Schema.Literals(['landline', 'mobile-lvn', 'landline-toll-free']),
          ),
          pattern: Schema.optionalKey(Schema.String),
          search_pattern: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          features: Schema.optionalKey(
            Schema.Literals([
              'SMS',
              'VOICE',
              'SMS,VOICE',
              'MMS',
              'SMS,MMS',
              'VOICE,MMS',
              'SMS,MMS,VOICE',
            ]),
          ),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnauthorizedSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UnauthorizedSchema)) },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Update a number',
    }),
    validator('form', Schema.toStandardSchemaV1(NumberDetailsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
