import * as z from 'zod'

export const HouseSchema = z.enum(['Commons', 'Lords']).meta({ ref: 'House' })

export type House = z.infer<typeof HouseSchema>

export const BusinessItemHouseSchema = z
  .strictObject({ house: HouseSchema.exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'BusinessItemHouse' })

export type BusinessItemHouse = z.infer<typeof BusinessItemHouseSchema>

export const BusinessItemSchema = z
  .strictObject({
    businessItemUri: z.url().nullable().exactOptional(),
    houseId: z.string().nullable().exactOptional(),
    houseName: z.string().nullable().exactOptional(),
    houseUri: z.url().nullable().exactOptional(),
    houses: z.array(BusinessItemHouseSchema).nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    itemDate: z.iso.datetime({ offset: true }).exactOptional(),
    link: z.string().nullable().exactOptional(),
    procedureStepId: z.string().nullable().exactOptional(),
    procedureStepUri: z.url().nullable().exactOptional(),
    sequence: z.int32().exactOptional(),
    stepName: z.string().nullable().exactOptional(),
    treatyId: z.string().nullable().exactOptional(),
    treatyUri: z.url().nullable().exactOptional(),
    workpackageProcedureUri: z.url().nullable().exactOptional(),
  })
  .meta({ ref: 'BusinessItem' })

export type BusinessItem = z.infer<typeof BusinessItemSchema>

export const LinkSchema = z
  .strictObject({
    href: z.string().nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
    rel: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const BusinessItemResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: BusinessItemSchema.exactOptional(),
  })
  .meta({ ref: 'BusinessItemResource' })

export type BusinessItemResource = z.infer<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = z
  .strictObject({
    items: z.array(BusinessItemResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'BusinessItemResourceCollection' })

export type BusinessItemResourceCollection = z.infer<typeof BusinessItemResourceCollectionSchema>

export const DepartmentSchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const GovernmentOrganisationSchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'GovernmentOrganisation' })

export type GovernmentOrganisation = z.infer<typeof GovernmentOrganisationSchema>

export const GovernmentOrganisationResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: GovernmentOrganisationSchema.exactOptional(),
  })
  .meta({ ref: 'GovernmentOrganisationResource' })

export type GovernmentOrganisationResource = z.infer<typeof GovernmentOrganisationResourceSchema>

export const GovernmentOrganisationResourceCollectionSchema = z
  .strictObject({
    items: z.array(GovernmentOrganisationResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'GovernmentOrganisationResourceCollection' })

export type GovernmentOrganisationResourceCollection = z.infer<
  typeof GovernmentOrganisationResourceCollectionSchema
>

export const ParliamentaryConclusionSchema = z
  .enum(['NotConcluded', 'CanRatify', 'CantRatify'])
  .meta({ ref: 'ParliamentaryConclusion' })

export type ParliamentaryConclusion = z.infer<typeof ParliamentaryConclusionSchema>

export const ParliamentaryProcessSchema = z
  .enum(['NotConcluded', 'Concluded'])
  .meta({ ref: 'ParliamentaryProcess' })

export type ParliamentaryProcess = z.infer<typeof ParliamentaryProcessSchema>

export const SeriesMembershipSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesMembership' })

export type SeriesMembership = z.infer<typeof SeriesMembershipSchema>

export const SeriesMembershipResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: SeriesMembershipSchema.exactOptional(),
  })
  .meta({ ref: 'SeriesMembershipResource' })

export type SeriesMembershipResource = z.infer<typeof SeriesMembershipResourceSchema>

export const SeriesMembershipResourceCollectionSchema = z
  .strictObject({
    items: z.array(SeriesMembershipResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'SeriesMembershipResourceCollection' })

export type SeriesMembershipResourceCollection = z.infer<
  typeof SeriesMembershipResourceCollectionSchema
>

export const SeriesMembershipTypeSchema = z
  .enum([
    'CountrySeriesMembership',
    'EuropeanUnionSeriesMembership',
    'MiscellaneousSeriesMembership',
  ])
  .meta({ ref: 'SeriesMembershipType' })

export type SeriesMembershipType = z.infer<typeof SeriesMembershipTypeSchema>

export const TreatySeriesMembershipSchema = z
  .strictObject({
    citation: z.string().nullable().exactOptional(),
    seriesMembershipType: SeriesMembershipTypeSchema.exactOptional(),
    uri: z.url().nullable().exactOptional(),
  })
  .meta({ ref: 'TreatySeriesMembership' })

export type TreatySeriesMembership = z.infer<typeof TreatySeriesMembershipSchema>

export const TreatySchema = z
  .strictObject({
    commandPaperNumber: z.int32().nullable().exactOptional(),
    commandPaperPrefix: z.string().nullable().exactOptional(),
    commonsLayingDate: z.iso.datetime({ offset: true }).exactOptional(),
    countrySeriesItemCitation: z.string().nullable().exactOptional(),
    countrySeriesMembership: z.url().nullable().exactOptional(),
    debateScheduled: z.string().nullable().exactOptional(),
    europeanSeriesItemCitation: z.string().nullable().exactOptional(),
    europeanUnionSeriesMembership: z.url().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    layingBodyDepartment: DepartmentSchema.exactOptional(),
    layingBodyDepartmentId: z.int32().nullable().exactOptional(),
    layingBodyName: z.string().nullable().exactOptional(),
    leadDepartment: DepartmentSchema.exactOptional(),
    leadGovernmentOrganisationDepartmentId: z.int32().nullable().exactOptional(),
    leadGovernmentOrganisationGroupName: z.string().nullable().exactOptional(),
    lordsLayingDate: z.iso.datetime({ offset: true }).exactOptional(),
    miscSeriesItemCitation: z.string().nullable().exactOptional(),
    miscellaneousSeriesMembership: z.url().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    parliamentaryConclusion: ParliamentaryConclusionSchema.exactOptional(),
    treatySeriesMembership: TreatySeriesMembershipSchema.exactOptional(),
    uri: z.url().nullable().exactOptional(),
    webLink: z.url().nullable().exactOptional(),
  })
  .meta({ ref: 'Treaty' })

export type Treaty = z.infer<typeof TreatySchema>

export const TreatyResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: TreatySchema.exactOptional(),
  })
  .meta({ ref: 'TreatyResource' })

export type TreatyResource = z.infer<typeof TreatyResourceSchema>

export const TreatyResourceCollectionSchema = z
  .strictObject({
    items: z.array(TreatyResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'TreatyResourceCollection' })

export type TreatyResourceCollection = z.infer<typeof TreatyResourceCollectionSchema>
