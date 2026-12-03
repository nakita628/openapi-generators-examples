import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BillSchema,
  BillIncludeSchema,
  BillListSchema,
  BillSortOptionSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const billsHandler = new Hono()
  .get(
    '/bills',
    describeRoute({
      description:
        'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
      operationId: 'bills_search_bills_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BillListSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Bills Search',
      tags: ['bills'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
          ),
          session: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by session identifier.' }),
          ),
          chamber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by chamber of origination.' }),
          ),
          identifier: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({ description: 'Filter to only include bills with this identifier.' }),
          classification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by classification, e.g. bill or resolution',
            }),
          ),
          subject: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({ description: 'Filter by one or more subjects.' }),
          updated_since: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills with updates since a given date.',
            }),
          ),
          created_since: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills created since a given date.',
            }),
          ),
          action_since: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills with an action since a given date.',
            }),
          ),
          sort: BillSortOptionSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updated_desc')),
          ).annotate({ description: 'Desired sort order for bill results.' }),
          sponsor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills sponsored by a given name or person ID.',
            }),
          ),
          sponsor_classification: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter matched sponsors to only include particular types of sponsorships.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by full text search term.' }),
          ),
          include: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(BillIncludeSchema)),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({ description: 'Additional information to include in response.' }),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/ocd-bill/:openstates_bill_id',
    describeRoute({
      description: 'Obtain bill information by internal ID in the format ocd-bill/*uuid*.',
      operationId: 'bill_detail_by_id_bills_ocd_bill__openstates_bill_id__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BillSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail By Id',
      tags: ['bills'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ openstates_bill_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(BillIncludeSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/:jurisdiction/:session/:bill_id',
    describeRoute({
      description: 'Obtain bill information based on (state, session, bill_id).',
      operationId: 'bill_detail_bills__jurisdiction___session___bill_id__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BillSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail',
      tags: ['bills'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.String,
          session: Schema.String,
          bill_id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(BillIncludeSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
