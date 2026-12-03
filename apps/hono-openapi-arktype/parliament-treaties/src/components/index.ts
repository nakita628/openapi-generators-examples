import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const HouseSchema = type("'Commons' | 'Lords'").configure({ ref: 'House' })

export type House = typeof HouseSchema.infer

export const BusinessItemHouseSchema = type({
  'house?': HouseSchema,
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'BusinessItemHouse' })

export type BusinessItemHouse = typeof BusinessItemHouseSchema.infer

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
}).configure({ ref: 'BusinessItem' })

export type BusinessItem = typeof BusinessItemSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const BusinessItemResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': BusinessItemSchema,
  '+': 'reject',
}).configure({ ref: 'BusinessItemResource' })

export type BusinessItemResource = typeof BusinessItemResourceSchema.infer

export const BusinessItemResourceCollectionSchema = type({
  'items?': type(type(BusinessItemResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'BusinessItemResourceCollection' })

export type BusinessItemResourceCollection = typeof BusinessItemResourceCollectionSchema.infer

export const DepartmentSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Department' })

export type Department = typeof DepartmentSchema.infer

export const GovernmentOrganisationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'GovernmentOrganisation' })

export type GovernmentOrganisation = typeof GovernmentOrganisationSchema.infer

export const GovernmentOrganisationResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': GovernmentOrganisationSchema,
  '+': 'reject',
}).configure({ ref: 'GovernmentOrganisationResource' })

export type GovernmentOrganisationResource = typeof GovernmentOrganisationResourceSchema.infer

export const GovernmentOrganisationResourceCollectionSchema = type({
  'items?': type(type(GovernmentOrganisationResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'GovernmentOrganisationResourceCollection' })

export type GovernmentOrganisationResourceCollection =
  typeof GovernmentOrganisationResourceCollectionSchema.infer

export const ParliamentaryConclusionSchema = type(
  "'NotConcluded' | 'CanRatify' | 'CantRatify'",
).configure({ ref: 'ParliamentaryConclusion' })

export type ParliamentaryConclusion = typeof ParliamentaryConclusionSchema.infer

export const ParliamentaryProcessSchema = type("'NotConcluded' | 'Concluded'").configure({
  ref: 'ParliamentaryProcess',
})

export type ParliamentaryProcess = typeof ParliamentaryProcessSchema.infer

export const SeriesMembershipSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SeriesMembership' })

export type SeriesMembership = typeof SeriesMembershipSchema.infer

export const SeriesMembershipResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': SeriesMembershipSchema,
  '+': 'reject',
}).configure({ ref: 'SeriesMembershipResource' })

export type SeriesMembershipResource = typeof SeriesMembershipResourceSchema.infer

export const SeriesMembershipResourceCollectionSchema = type({
  'items?': type(type(SeriesMembershipResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'SeriesMembershipResourceCollection' })

export type SeriesMembershipResourceCollection =
  typeof SeriesMembershipResourceCollectionSchema.infer

export const SeriesMembershipTypeSchema = type(
  "'CountrySeriesMembership' | 'EuropeanUnionSeriesMembership' | 'MiscellaneousSeriesMembership'",
).configure({ ref: 'SeriesMembershipType' })

export type SeriesMembershipType = typeof SeriesMembershipTypeSchema.infer

export const TreatySeriesMembershipSchema = type({
  'citation?': 'string | null',
  'seriesMembershipType?': SeriesMembershipTypeSchema,
  'uri?': 'string.url | null',
  '+': 'reject',
}).configure({ ref: 'TreatySeriesMembership' })

export type TreatySeriesMembership = typeof TreatySeriesMembershipSchema.infer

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
}).configure({ ref: 'Treaty' })

export type Treaty = typeof TreatySchema.infer

export const TreatyResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': TreatySchema,
  '+': 'reject',
}).configure({ ref: 'TreatyResource' })

export type TreatyResource = typeof TreatyResourceSchema.infer

export const TreatyResourceCollectionSchema = type({
  'items?': type(type(TreatyResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'TreatyResourceCollection' })

export type TreatyResourceCollection = typeof TreatyResourceCollectionSchema.infer
