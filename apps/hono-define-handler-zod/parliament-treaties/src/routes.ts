import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HouseSchema = z.enum(['Commons', 'Lords'])

export type House = z.infer<typeof HouseSchema>

export const BusinessItemHouseSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type BusinessItemHouse = z.infer<typeof BusinessItemHouseSchema>

export const BusinessItemSchema = z.strictObject({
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

export type BusinessItem = z.infer<typeof BusinessItemSchema>

export const LinkSchema = z.strictObject({
  href: z.string().nullable().exactOptional(),
  method: z.string().nullable().exactOptional(),
  rel: z.string().nullable().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const BusinessItemResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: BusinessItemSchema.exactOptional(),
})

export type BusinessItemResource = z.infer<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = z.strictObject({
  items: z.array(BusinessItemResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type BusinessItemResourceCollection = z.infer<typeof BusinessItemResourceCollectionSchema>

export const DepartmentSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Department = z.infer<typeof DepartmentSchema>

export const GovernmentOrganisationSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type GovernmentOrganisation = z.infer<typeof GovernmentOrganisationSchema>

export const GovernmentOrganisationResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: GovernmentOrganisationSchema.exactOptional(),
})

export type GovernmentOrganisationResource = z.infer<typeof GovernmentOrganisationResourceSchema>

export const GovernmentOrganisationResourceCollectionSchema = z.strictObject({
  items: z.array(GovernmentOrganisationResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type GovernmentOrganisationResourceCollection = z.infer<
  typeof GovernmentOrganisationResourceCollectionSchema
>

export const ParliamentaryConclusionSchema = z.enum(['NotConcluded', 'CanRatify', 'CantRatify'])

export type ParliamentaryConclusion = z.infer<typeof ParliamentaryConclusionSchema>

export const ParliamentaryProcessSchema = z.enum(['NotConcluded', 'Concluded'])

export type ParliamentaryProcess = z.infer<typeof ParliamentaryProcessSchema>

export const SeriesMembershipSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type SeriesMembership = z.infer<typeof SeriesMembershipSchema>

export const SeriesMembershipResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: SeriesMembershipSchema.exactOptional(),
})

export type SeriesMembershipResource = z.infer<typeof SeriesMembershipResourceSchema>

export const SeriesMembershipResourceCollectionSchema = z.strictObject({
  items: z.array(SeriesMembershipResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type SeriesMembershipResourceCollection = z.infer<
  typeof SeriesMembershipResourceCollectionSchema
>

export const SeriesMembershipTypeSchema = z.enum([
  'CountrySeriesMembership',
  'EuropeanUnionSeriesMembership',
  'MiscellaneousSeriesMembership',
])

export type SeriesMembershipType = z.infer<typeof SeriesMembershipTypeSchema>

export const TreatySeriesMembershipSchema = z.strictObject({
  citation: z.string().nullable().exactOptional(),
  seriesMembershipType: SeriesMembershipTypeSchema.exactOptional(),
  uri: z.url().nullable().exactOptional(),
})

export type TreatySeriesMembership = z.infer<typeof TreatySeriesMembershipSchema>

export const TreatySchema = z.strictObject({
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

export type Treaty = z.infer<typeof TreatySchema>

export const TreatyResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: TreatySchema.exactOptional(),
})

export type TreatyResource = z.infer<typeof TreatyResourceSchema>

export const TreatyResourceCollectionSchema = z.strictObject({
  items: z.array(TreatyResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type TreatyResourceCollection = z.infer<typeof TreatyResourceCollectionSchema>

export const getApiBusinessItemIdHandler = defineHandler({
  param: z.object({
    id: z.string().nullable().meta({ description: 'Business item with the ID specified' }),
  }),
  response: BusinessItemResourceSchema,
})

export const getApiGovernmentOrganisationHandler = defineHandler({
  response: GovernmentOrganisationResourceCollectionSchema,
})

export const getApiSeriesMembershipHandler = defineHandler({
  response: SeriesMembershipResourceCollectionSchema,
})

export const getApiTreatyHandler = defineHandler({
  query: z.object({
    SearchText: z
      .string()
      .nullable()
      .meta({ description: 'Treaties which contains the search text specified' })
      .exactOptional(),
    GovernmentOrganisationId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Treaties with the government organisation id specified' }),
      )
      .exactOptional(),
    Series: SeriesMembershipTypeSchema.exactOptional(),
    ParliamentaryProcess: ParliamentaryProcessSchema.exactOptional(),
    DebateScheduled: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Treaties which contain a scheduled debate' }),
      )
      .exactOptional(),
    MotionToNotRatify: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Treaties which contain a motion to not ratify' }),
      )
      .exactOptional(),
    RecommendedNotRatify: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({ description: 'Treaties which are recommended to not ratify' }),
      )
      .exactOptional(),
    House: HouseSchema.exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .meta({ description: 'The number of records to skip from the first, default is 0' })
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .meta({ description: 'The number of records to return, default is 20' })
      .exactOptional(),
  }),
  response: TreatyResourceCollectionSchema,
})

export const getApiTreatyIdHandler = defineHandler({
  param: z.object({ id: z.string().nullable().meta({ description: 'Treaty with ID specified' }) }),
  response: TreatyResourceSchema,
})

export const getApiTreatyIdBusinessItemsHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .nullable()
      .meta({ description: 'Business items belonging to treaty with the ID specified' }),
  }),
  response: BusinessItemResourceCollectionSchema,
})
