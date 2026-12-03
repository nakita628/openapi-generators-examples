import { t } from 'elysia'

export const DatasetSchema = t.Object({
  dataEntry: t.Optional(t.Object({})),
  feature: t.Optional(t.Object({})),
  model_uri: t.Optional(t.String()),
  query: t.Optional(t.Object({})),
})

export const FacetSchema = t.Object({ facet: t.Optional(t.Object({})) })

export const InvestigationSchema = t.Object({
  _childDocuments_: t.Optional(t.Object({})),
  assay: t.Optional(t.String()),
  document_uuid: t.Optional(t.String()),
  effectendpoint: t.Optional(t.String()),
  endpoint: t.Optional(t.String()),
  endpointcategory: t.Optional(t.String()),
  err: t.Optional(t.Number()),
  errQualifier: t.Optional(t.String()),
  guidance: t.Optional(t.String()),
  investigation: t.Optional(t.String()),
  loQualifier: t.Optional(t.String()),
  loValue: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  owner_name: t.Optional(t.String()),
  publicname: t.Optional(t.String()),
  reference: t.Optional(t.String()),
  reference_owner: t.Optional(t.String()),
  reference_year: t.Optional(t.String()),
  resulttype: t.Optional(t.String()),
  s_uuid: t.Optional(t.String()),
  studyResultType: t.Optional(t.String()),
  substanceType: t.Optional(t.String()),
  textValue: t.Optional(t.String()),
  topcategory: t.Optional(t.String()),
  type_s: t.Optional(t.String()),
  unit: t.Optional(t.String()),
  upQualifier: t.Optional(t.String()),
  upValue: t.Optional(t.Number()),
  updated: t.Optional(t.String()),
})

export const SolrQuerySchema = t.Object({
  facet: t.Optional(t.String()),
  filter: t.Optional(t.String()),
  query: t.Optional(t.String()),
  rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sort: t.Optional(t.Boolean()),
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SolrResponseSchema = t.Object({
  response: t.Optional(
    t.Object({
      docs: t.Optional(t.Array(t.Object({}))),
      maxScore: t.Optional(t.Number()),
      numFound: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  responseHeader: t.Optional(
    t.Object({
      QTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      params: t.Optional(t.Object({})),
      status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      zkConnected: t.Optional(t.Boolean()),
    }),
  ),
})

export const SubstanceSchema = t.Object({ substance: t.Optional(t.Object({})) })

export const SubstanceCompositionSchema = t.Object({
  composition: t.Optional(t.Object({})),
  feature: t.Optional(t.Object({})),
})

export const SubstanceStudySchema = t.Object({ study: t.Optional(t.Object({})) })

export const SubstanceStudySummarySchema = t.Object({ facet: t.Optional(t.Object({})) })
