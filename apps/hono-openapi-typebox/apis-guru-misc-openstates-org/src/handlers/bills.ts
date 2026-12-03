import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BillSchema,
  BillIncludeSchema,
  BillListSchema,
  BillSortOptionSchema,
  HTTPValidationErrorSchema,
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

export const billsHandler = new Hono()
  .get(
    '/bills',
    describeRoute({
      description:
        'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
      operationId: 'bills_search_bills_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BillListSchema)) } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Bills Search',
      tags: ['bills'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          jurisdiction: Type.Optional(
            Type.String({ description: 'Filter by jurisdiction name or ID.' }),
          ),
          session: Type.Optional(Type.String({ description: 'Filter by session identifier.' })),
          chamber: Type.Optional(Type.String({ description: 'Filter by chamber of origination.' })),
          identifier: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Filter to only include bills with this identifier.',
              default: [],
            }),
          ),
          classification: Type.Optional(
            Type.String({ description: 'Filter by classification, e.g. bill or resolution' }),
          ),
          subject: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Filter by one or more subjects.',
              default: [],
            }),
          ),
          updated_since: Type.Optional(
            Type.String({
              description: 'Filter to only include bills with updates since a given date.',
            }),
          ),
          created_since: Type.Optional(
            Type.String({
              description: 'Filter to only include bills created since a given date.',
            }),
          ),
          action_since: Type.Optional(
            Type.String({
              description: 'Filter to only include bills with an action since a given date.',
            }),
          ),
          sort: Type.Optional(
            Type.Intersect([BillSortOptionSchema], {
              default: 'updated_desc',
              description: 'Desired sort order for bill results.',
            }),
          ),
          sponsor: Type.Optional(
            Type.String({
              description: 'Filter to only include bills sponsored by a given name or person ID.',
            }),
          ),
          sponsor_classification: Type.Optional(
            Type.String({
              description:
                'Filter matched sponsors to only include particular types of sponsorships.',
            }),
          ),
          q: Type.Optional(Type.String({ description: 'Filter by full text search term.' })),
          include: Type.Optional(
            Type.Array(BillIncludeSchema, {
              description: 'Additional information to include in response.',
              default: [],
            }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          apikey: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BillSchema)) } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail By Id',
      tags: ['bills'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ openstates_bill_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(BillIncludeSchema, { default: [] })),
          apikey: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BillSchema)) } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Bill Detail',
      tags: ['bills'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          jurisdiction: Type.String(),
          session: Type.String(),
          bill_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(BillIncludeSchema, { default: [] })),
          apikey: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
