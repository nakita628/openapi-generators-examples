import { t, type UnwrapSchema } from 'elysia'

export const BillsModel = {
  bills_search_bills_getQuery: t.Object({
    jurisdiction: t.Optional(
      t.String({ title: 'Jurisdiction', description: 'Filter by jurisdiction name or ID.' }),
    ),
    session: t.Optional(
      t.String({ title: 'Session', description: 'Filter by session identifier.' }),
    ),
    chamber: t.Optional(
      t.String({ title: 'Chamber', description: 'Filter by chamber of origination.' }),
    ),
    identifier: t.Optional(
      t.Array(t.String(), {
        title: 'Identifier',
        description: 'Filter to only include bills with this identifier.',
        default: [],
      }),
    ),
    classification: t.Optional(
      t.String({
        title: 'Classification',
        description: 'Filter by classification, e.g. bill or resolution',
      }),
    ),
    subject: t.Optional(
      t.Array(t.String(), {
        title: 'Subject',
        description: 'Filter by one or more subjects.',
        default: [],
      }),
    ),
    updated_since: t.Optional(
      t.String({
        title: 'Updated Since',
        description: 'Filter to only include bills with updates since a given date.',
      }),
    ),
    created_since: t.Optional(
      t.String({
        title: 'Created Since',
        description: 'Filter to only include bills created since a given date.',
      }),
    ),
    action_since: t.Optional(
      t.String({
        title: 'Action Since',
        description: 'Filter to only include bills with an action since a given date.',
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(
        [
          'updated_asc',
          'updated_desc',
          'first_action_asc',
          'first_action_desc',
          'latest_action_asc',
          'latest_action_desc',
        ],
        { title: 'BillSortOption', description: 'An enumeration.', default: undefined },
      ),
    ),
    sponsor: t.Optional(
      t.String({
        title: 'Sponsor',
        description: 'Filter to only include bills sponsored by a given name or person ID.',
      }),
    ),
    sponsor_classification: t.Optional(
      t.String({
        title: 'Sponsor Classification',
        description: 'Filter matched sponsors to only include particular types of sponsorships.',
      }),
    ),
    q: t.Optional(t.String({ title: 'Q', description: 'Filter by full text search term.' })),
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'sponsorships',
            'abstracts',
            'other_titles',
            'other_identifiers',
            'actions',
            'sources',
            'documents',
            'versions',
            'votes',
            'related_bills',
          ],
          { title: 'BillInclude', description: 'An enumeration.', default: undefined },
        ),
        { description: 'Additional information to include in response.', default: [] },
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Per Page', default: 10 })),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  bills_search_bills_getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  bill_detail_by_id_bills_ocd_bill__openstates_bill_id__getParams: t.Object({
    openstates_bill_id: t.String({ title: 'Openstates Bill Id' }),
  }),
  bill_detail_by_id_bills_ocd_bill__openstates_bill_id__getQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'sponsorships',
            'abstracts',
            'other_titles',
            'other_identifiers',
            'actions',
            'sources',
            'documents',
            'versions',
            'votes',
            'related_bills',
          ],
          { title: 'BillInclude', description: 'An enumeration.', default: undefined },
        ),
        { default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  bill_detail_by_id_bills_ocd_bill__openstates_bill_id__getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  bill_detail_bills__jurisdiction___session___bill_id__getParams: t.Object({
    jurisdiction: t.String({ title: 'Jurisdiction' }),
    session: t.String({ title: 'Session' }),
    bill_id: t.String({ title: 'Bill Id' }),
  }),
  bill_detail_bills__jurisdiction___session___bill_id__getQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'sponsorships',
            'abstracts',
            'other_titles',
            'other_identifiers',
            'actions',
            'sources',
            'documents',
            'versions',
            'votes',
            'related_bills',
          ],
          { title: 'BillInclude', description: 'An enumeration.', default: undefined },
        ),
        { default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  bill_detail_bills__jurisdiction___session___bill_id__getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type BillsModel = { [k in keyof typeof BillsModel]: UnwrapSchema<(typeof BillsModel)[k]> }
