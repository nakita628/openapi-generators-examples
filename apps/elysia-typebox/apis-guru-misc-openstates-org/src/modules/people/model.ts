import { t, type UnwrapSchema } from 'elysia'

export const PeopleModel = {
  people_search_people_getQuery: t.Object({
    jurisdiction: t.Optional(
      t.String({ title: 'Jurisdiction', description: 'Filter by jurisdiction name or id.' }),
    ),
    name: t.Optional(
      t.String({ title: 'Name', description: 'Filter by name, case-insensitive match.' }),
    ),
    id: t.Optional(
      t.Array(t.String(), {
        title: 'Id',
        description: 'Filter by id, can be specified multiple times for multiple people.',
        default: [],
      }),
    ),
    org_classification: t.Optional(
      t.UnionEnum(['legislature', 'executive', 'lower', 'upper', 'government'], {
        title: 'OrgClassification',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    district: t.Optional(t.String({ title: 'District', description: 'Filter by district name.' })),
    include: t.Optional(
      t.Array(
        t.UnionEnum(['other_names', 'other_identifiers', 'links', 'sources', 'offices'], {
          title: 'PersonInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional information to include in response.', default: [] },
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Per Page', default: 10 })),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  people_search_people_getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type PeopleModel = { [k in keyof typeof PeopleModel]: UnwrapSchema<(typeof PeopleModel)[k]> }
