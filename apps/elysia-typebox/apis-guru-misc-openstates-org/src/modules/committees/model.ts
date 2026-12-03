import { t, type UnwrapSchema } from 'elysia'

export const CommitteesModel = {
  committee_list_committees_getQuery: t.Object({
    jurisdiction: t.Optional(
      t.String({ title: 'Jurisdiction', description: 'Filter by jurisdiction name or ID.' }),
    ),
    classification: t.Optional(
      t.UnionEnum(['committee', 'subcommittee'], {
        title: 'CommitteeClassification',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    parent: t.Optional(
      t.String({ title: 'Parent', description: 'ocd-organization ID of parent committee.' }),
    ),
    chamber: t.Optional(
      t.UnionEnum(['legislature', 'executive', 'lower', 'upper', 'government'], {
        title: 'OrgClassification',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    include: t.Optional(
      t.Array(
        t.UnionEnum(['memberships', 'links', 'sources'], {
          title: 'CommitteeInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional includes for the Committee response.', default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Per Page', default: 20 })),
  }),
  committee_list_committees_getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  committee_detail_committees__committee_id__getParams: t.Object({
    committee_id: t.String({ title: 'Committee Id' }),
  }),
  committee_detail_committees__committee_id__getQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(['memberships', 'links', 'sources'], {
          title: 'CommitteeInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional includes for the Committee response.', default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  committee_detail_committees__committee_id__getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type CommitteesModel = {
  [k in keyof typeof CommitteesModel]: UnwrapSchema<(typeof CommitteesModel)[k]>
}
