import { type } from 'arktype'

export const HouseSchema = type("'Commons' | 'Lords'")

export type HouseSchema = typeof HouseSchema.infer

export const BusinessItemHouseSchema = type({
  'house?': HouseSchema,
  'name?': 'string | null',
  '+': 'reject',
})

export type BusinessItemHouseSchema = typeof BusinessItemHouseSchema.infer

export const LaidPaperTypeSchema = type("'StatutoryInstrument' | 'ProposedNegative'")

export type LaidPaperTypeSchema = typeof LaidPaperTypeSchema.infer

export const BusinessItemSchema = type({
  'businessItemUri?': 'string.url | null',
  'houseId?': 'string | null',
  'houseName?': 'string | null',
  'houseUri?': 'string.url | null',
  'houses?': type(type(BusinessItemHouseSchema).array()).or('null'),
  'id?': 'string | null',
  'itemDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'laidPaperType?': LaidPaperTypeSchema,
  'link?': 'string | null',
  'procedureStepId?': 'string | null',
  'procedureStepUri?': 'string.url | null',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'statutoryInstrumentId?': 'string | null',
  'statutoryInstrumentUri?': 'string.url | null',
  'stepName?': 'string | null',
  'workpackageProcedureUri?': 'string.url | null',
  '+': 'reject',
})

export type BusinessItemSchema = typeof BusinessItemSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
})

export type LinkSchema = typeof LinkSchema.infer

export const BusinessItemResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': BusinessItemSchema,
  '+': 'reject',
})

export type BusinessItemResourceSchema = typeof BusinessItemResourceSchema.infer

export const BusinessItemResourceCollectionSchema = type({
  'items?': type(type(BusinessItemResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BusinessItemResourceCollectionSchema = typeof BusinessItemResourceCollectionSchema.infer

export const DepartmentSchema = type({
  'departmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type DepartmentSchema = typeof DepartmentSchema.infer

export const LaidPaperSummarySchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type LaidPaperSummarySchema = typeof LaidPaperSummarySchema.infer

export const LayingBodySchema = type({
  'departmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type LayingBodySchema = typeof LayingBodySchema.infer

export const LayingBodyResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': LayingBodySchema,
  '+': 'reject',
})

export type LayingBodyResourceSchema = typeof LayingBodyResourceSchema.infer

export const LayingBodyResourceCollectionSchema = type({
  'items?': type(type(LayingBodyResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type LayingBodyResourceCollectionSchema = typeof LayingBodyResourceCollectionSchema.infer

export const ParliamentaryProcessSchema = type("'NotConcluded' | 'Concluded'")

export type ParliamentaryProcessSchema = typeof ParliamentaryProcessSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': 'string | null',
  'instance?': 'string | null',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'title?': 'string | null',
  'type?': 'string | null',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
      type('unknown').allows(value),
  ),
)

export type ProblemDetailsSchema = typeof ProblemDetailsSchema.infer

export const ProcedureSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ProcedureSchema = typeof ProcedureSchema.infer

export const ProcedureDetailsSchema = type({
  'description?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ProcedureDetailsSchema = typeof ProcedureDetailsSchema.infer

export const ProcedureDetailsResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ProcedureDetailsSchema,
  '+': 'reject',
})

export type ProcedureDetailsResourceSchema = typeof ProcedureDetailsResourceSchema.infer

export const ProcedureResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ProcedureSchema,
  '+': 'reject',
})

export type ProcedureResourceSchema = typeof ProcedureResourceSchema.infer

export const ProcedureResourceCollectionSchema = type({
  'items?': type(type(ProcedureResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProcedureResourceCollectionSchema = typeof ProcedureResourceCollectionSchema.infer

export const ProposedNegativeStatutoryInstrumentSchema = type({
  'commonsLayingDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'commonsPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'departmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'layingBodyDepartment?': DepartmentSchema,
  'layingBodyId?': 'string | null',
  'layingBodyName?': 'string | null',
  'link?': 'string | null',
  'lordsLayingDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lordsPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'procedure?': ProcedureSchema,
  'procedureName?': 'string | null',
  'procedureUri?': 'string | null',
  'statutoryInstrument?': LaidPaperSummarySchema,
  'statutoryInstrumentPaperId?': 'string | null',
  'statutoryInstrumentPaperName?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ProposedNegativeStatutoryInstrumentSchema =
  typeof ProposedNegativeStatutoryInstrumentSchema.infer

export const ProposedNegativeStatutoryInstrumentResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': ProposedNegativeStatutoryInstrumentSchema,
  '+': 'reject',
})

export type ProposedNegativeStatutoryInstrumentResourceSchema =
  typeof ProposedNegativeStatutoryInstrumentResourceSchema.infer

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = type({
  'items?': type(type(ProposedNegativeStatutoryInstrumentResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProposedNegativeStatutoryInstrumentResourceCollectionSchema =
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema.infer

export const StatutoryInstrumentSchema = type({
  'commonsLayingDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'commonsPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'departmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'layingBodyDepartment?': DepartmentSchema,
  'layingBodyId?': 'string | null',
  'layingBodyName?': 'string | null',
  'link?': 'string | null',
  'lordsLayingDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lordsPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'paperComingIntoForceDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'paperComingIntoForceNote?': 'string | null',
  'paperMadeDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'paperNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'paperPrefix?': 'string | null',
  'paperYear?': 'string | null',
  'procedure?': ProcedureSchema,
  'procedureName?': 'string | null',
  'procedureUri?': 'string | null',
  'proposedNegativeStatutoryInstrument?': LaidPaperSummarySchema,
  'proposedNegativeStatutoryInstrumentPaperId?': 'string | null',
  'proposedNegativeStatutoryInstrumentPaperName?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type StatutoryInstrumentSchema = typeof StatutoryInstrumentSchema.infer

export const StatutoryInstrumentResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': StatutoryInstrumentSchema,
  '+': 'reject',
})

export type StatutoryInstrumentResourceSchema = typeof StatutoryInstrumentResourceSchema.infer

export const StatutoryInstrumentResourceCollectionSchema = type({
  'items?': type(type(StatutoryInstrumentResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type StatutoryInstrumentResourceCollectionSchema =
  typeof StatutoryInstrumentResourceCollectionSchema.infer

export const StatutoryInstrumentTypeSchema = type(
  "'DraftAffirmative' | 'DraftNegative' | 'MadeAffirmative' | 'MadeNegative'",
)

export type StatutoryInstrumentTypeSchema = typeof StatutoryInstrumentTypeSchema.infer
