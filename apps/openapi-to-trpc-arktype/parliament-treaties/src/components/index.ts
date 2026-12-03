import { type } from 'arktype'

export const HouseSchema = type("'Commons' | 'Lords'")

export type HouseSchema = typeof HouseSchema.infer

export const BusinessItemHouseSchema = type({
  'house?': HouseSchema,
  'name?': 'string | null',
  '+': 'reject',
})

export type BusinessItemHouseSchema = typeof BusinessItemHouseSchema.infer

export const BusinessItemSchema = type({
  'businessItemUri?': 'string.url | null',
  'houseId?': 'string | null',
  'houseName?': 'string | null',
  'houseUri?': 'string.url | null',
  'houses?': type(type(BusinessItemHouseSchema).array()).or('null'),
  'id?': 'string | null',
  'itemDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'link?': 'string | null',
  'procedureStepId?': 'string | null',
  'procedureStepUri?': 'string.url | null',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stepName?': 'string | null',
  'treatyId?': 'string | null',
  'treatyUri?': 'string.url | null',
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
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type DepartmentSchema = typeof DepartmentSchema.infer

export const GovernmentOrganisationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type GovernmentOrganisationSchema = typeof GovernmentOrganisationSchema.infer

export const GovernmentOrganisationResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': GovernmentOrganisationSchema,
  '+': 'reject',
})

export type GovernmentOrganisationResourceSchema = typeof GovernmentOrganisationResourceSchema.infer

export const GovernmentOrganisationResourceCollectionSchema = type({
  'items?': type(type(GovernmentOrganisationResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GovernmentOrganisationResourceCollectionSchema =
  typeof GovernmentOrganisationResourceCollectionSchema.infer

export const ParliamentaryConclusionSchema = type("'NotConcluded' | 'CanRatify' | 'CantRatify'")

export type ParliamentaryConclusionSchema = typeof ParliamentaryConclusionSchema.infer

export const ParliamentaryProcessSchema = type("'NotConcluded' | 'Concluded'")

export type ParliamentaryProcessSchema = typeof ParliamentaryProcessSchema.infer

export const SeriesMembershipSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesMembershipSchema = typeof SeriesMembershipSchema.infer

export const SeriesMembershipResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': SeriesMembershipSchema,
  '+': 'reject',
})

export type SeriesMembershipResourceSchema = typeof SeriesMembershipResourceSchema.infer

export const SeriesMembershipResourceCollectionSchema = type({
  'items?': type(type(SeriesMembershipResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesMembershipResourceCollectionSchema =
  typeof SeriesMembershipResourceCollectionSchema.infer

export const SeriesMembershipTypeSchema = type(
  "'CountrySeriesMembership' | 'EuropeanUnionSeriesMembership' | 'MiscellaneousSeriesMembership'",
)

export type SeriesMembershipTypeSchema = typeof SeriesMembershipTypeSchema.infer

export const TreatySeriesMembershipSchema = type({
  'citation?': 'string | null',
  'seriesMembershipType?': SeriesMembershipTypeSchema,
  'uri?': 'string.url | null',
  '+': 'reject',
})

export type TreatySeriesMembershipSchema = typeof TreatySeriesMembershipSchema.infer

export const TreatySchema = type({
  'commandPaperNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'commandPaperPrefix?': 'string | null',
  'commonsLayingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'countrySeriesItemCitation?': 'string | null',
  'countrySeriesMembership?': 'string.url | null',
  'debateScheduled?': 'string | null',
  'europeanSeriesItemCitation?': 'string | null',
  'europeanUnionSeriesMembership?': 'string.url | null',
  'id?': 'string | null',
  'layingBodyDepartment?': DepartmentSchema,
  'layingBodyDepartmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'layingBodyName?': 'string | null',
  'leadDepartment?': DepartmentSchema,
  'leadGovernmentOrganisationDepartmentId?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leadGovernmentOrganisationGroupName?': 'string | null',
  'lordsLayingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'miscSeriesItemCitation?': 'string | null',
  'miscellaneousSeriesMembership?': 'string.url | null',
  'name?': 'string | null',
  'parliamentaryConclusion?': ParliamentaryConclusionSchema,
  'treatySeriesMembership?': TreatySeriesMembershipSchema,
  'uri?': 'string.url | null',
  'webLink?': 'string.url | null',
  '+': 'reject',
})

export type TreatySchema = typeof TreatySchema.infer

export const TreatyResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': TreatySchema,
  '+': 'reject',
})

export type TreatyResourceSchema = typeof TreatyResourceSchema.infer

export const TreatyResourceCollectionSchema = type({
  'items?': type(type(TreatyResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type TreatyResourceCollectionSchema = typeof TreatyResourceCollectionSchema.infer
