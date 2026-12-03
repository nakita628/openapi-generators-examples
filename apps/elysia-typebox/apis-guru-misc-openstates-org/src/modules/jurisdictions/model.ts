import { t, type UnwrapSchema } from 'elysia'

export const JurisdictionsModel = {
  jurisdiction_list_jurisdictions_getQuery: t.Object({
    classification: t.Optional(
      t.UnionEnum(['state', 'municipality', 'country'], {
        title: 'JurisdictionClassification',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    include: t.Optional(
      t.Array(
        t.UnionEnum(['organizations', 'legislative_sessions', 'latest_runs'], {
          title: 'JurisdictionInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional information to include in response.', default: [] },
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Per Page', default: 52 })),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  jurisdiction_list_jurisdictions_getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
  jurisdiction_detail_jurisdictions__jurisdiction_id__getParams: t.Object({
    jurisdiction_id: t.String({ title: 'Jurisdiction Id' }),
  }),
  jurisdiction_detail_jurisdictions__jurisdiction_id__getQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(['organizations', 'legislative_sessions', 'latest_runs'], {
          title: 'JurisdictionInclude',
          description: 'An enumeration.',
          default: undefined,
        }),
        { description: 'Additional includes for the Jurisdiction response.', default: [] },
      ),
    ),
    apikey: t.Optional(t.String({ title: 'Apikey' })),
  }),
  jurisdiction_detail_jurisdictions__jurisdiction_id__getHeaders: t.Object({
    'x-api-key': t.Optional(t.String({ title: 'X-Api-Key' })),
  }),
} as const

export type JurisdictionsModel = {
  [k in keyof typeof JurisdictionsModel]: UnwrapSchema<(typeof JurisdictionsModel)[k]>
}
