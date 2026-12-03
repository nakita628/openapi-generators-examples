import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BillIncludeSchema, BillSortOptionSchema } from '../components'

export const billsHandler = new Hono()
  .get(
    '/bills',
    tbValidator(
      'query',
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
          Type.String({ description: 'Filter to only include bills created since a given date.' }),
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
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/ocd-bill/:openstates_bill_id',
    tbValidator('param', Type.Object({ openstates_bill_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(BillIncludeSchema, { default: [] })),
        apikey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bills/:jurisdiction/:session/:bill_id',
    tbValidator(
      'param',
      Type.Object({ jurisdiction: Type.String(), session: Type.String(), bill_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(BillIncludeSchema, { default: [] })),
        apikey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
