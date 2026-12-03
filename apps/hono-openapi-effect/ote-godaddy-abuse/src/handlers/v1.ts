import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AbuseTicketSchema,
  AbuseTicketCreateSchema,
  AbuseTicketIdSchema,
  AbuseTicketListSchema,
  ErrorSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/abuse/tickets',
    describeRoute({
      operationId: 'getTickets',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(AbuseTicketListSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List all abuse tickets ids that match user provided filters',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'A_RECORD',
              'CHILD_ABUSE',
              'CONTENT',
              'FRAUD_WIRE',
              'IP_BLOCK',
              'MALWARE',
              'NETWORK_ABUSE',
              'PHISHING',
              'SPAM',
            ]),
          ),
          closed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sourceDomainOrIp: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String),
          createdStart: Schema.optionalKey(Schema.String),
          createdEnd: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/abuse/tickets',
    describeRoute({
      operationId: 'createTicket',
      responses: {
        '200': { description: 'No response was specified' },
        '201': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AbuseTicketIdSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a new abuse ticket',
      tags: ['v1'],
    }),
    validator('json', Schema.toStandardSchemaV1(AbuseTicketCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/abuse/tickets/:ticketId',
    describeRoute({
      operationId: 'getTicketInfo',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AbuseTicketSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
          description: 'Invalid ticket id provided',
        },
      },
      summary: 'Return the abuse ticket data for a given ticket id',
      tags: ['v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticketId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
