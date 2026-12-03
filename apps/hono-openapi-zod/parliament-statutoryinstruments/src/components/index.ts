import * as z from 'zod'

export const HouseSchema = z.enum(['Commons', 'Lords']).meta({ ref: 'House' })

export type House = z.infer<typeof HouseSchema>

export const BusinessItemHouseSchema = z
  .strictObject({ house: HouseSchema.exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'BusinessItemHouse' })

export type BusinessItemHouse = z.infer<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = z
  .enum(['StatutoryInstrument', 'ProposedNegative'])
  .meta({ ref: 'LaidPaperType' })

export type LaidPaperType = z.infer<typeof LaidPaperTypeSchema>

export const BusinessItemSchema = z
  .strictObject({
    businessItemUri: z.url().nullable().exactOptional(),
    houseId: z.string().nullable().exactOptional(),
    houseName: z.string().nullable().exactOptional(),
    houseUri: z.url().nullable().exactOptional(),
    houses: z.array(BusinessItemHouseSchema).nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    itemDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    laidPaperType: LaidPaperTypeSchema.exactOptional(),
    link: z.string().nullable().exactOptional(),
    procedureStepId: z.string().nullable().exactOptional(),
    procedureStepUri: z.url().nullable().exactOptional(),
    sequence: z.int32().exactOptional(),
    statutoryInstrumentId: z.string().nullable().exactOptional(),
    statutoryInstrumentUri: z.url().nullable().exactOptional(),
    stepName: z.string().nullable().exactOptional(),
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
  .strictObject({
    departmentId: z.int32().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const LaidPaperSummarySchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LaidPaperSummary' })

export type LaidPaperSummary = z.infer<typeof LaidPaperSummarySchema>

export const LayingBodySchema = z
  .strictObject({
    departmentId: z.int32().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LayingBody' })

export type LayingBody = z.infer<typeof LayingBodySchema>

export const LayingBodyResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: LayingBodySchema.exactOptional(),
  })
  .meta({ ref: 'LayingBodyResource' })

export type LayingBodyResource = z.infer<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = z
  .strictObject({
    items: z.array(LayingBodyResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'LayingBodyResourceCollection' })

export type LayingBodyResourceCollection = z.infer<typeof LayingBodyResourceCollectionSchema>

export const ParliamentaryProcessSchema = z
  .enum(['NotConcluded', 'Concluded'])
  .meta({ ref: 'ParliamentaryProcess' })

export type ParliamentaryProcess = z.infer<typeof ParliamentaryProcessSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({ ref: 'ProblemDetails' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const ProcedureSchema = z
  .strictObject({
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Procedure' })

export type Procedure = z.infer<typeof ProcedureSchema>

export const ProcedureDetailsSchema = z
  .strictObject({
    description: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ProcedureDetails' })

export type ProcedureDetails = z.infer<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: ProcedureDetailsSchema.exactOptional(),
  })
  .meta({ ref: 'ProcedureDetailsResource' })

export type ProcedureDetailsResource = z.infer<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: ProcedureSchema.exactOptional(),
  })
  .meta({ ref: 'ProcedureResource' })

export type ProcedureResource = z.infer<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = z
  .strictObject({
    items: z.array(ProcedureResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'ProcedureResourceCollection' })

export type ProcedureResourceCollection = z.infer<typeof ProcedureResourceCollectionSchema>

export const ProposedNegativeStatutoryInstrumentSchema = z
  .strictObject({
    commonsLayingDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    commonsPublishedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    departmentId: z.int32().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    layingBodyDepartment: DepartmentSchema.exactOptional(),
    layingBodyId: z.string().nullable().exactOptional(),
    layingBodyName: z.string().nullable().exactOptional(),
    link: z.string().nullable().exactOptional(),
    lordsLayingDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lordsPublishedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    procedure: ProcedureSchema.exactOptional(),
    procedureName: z.string().nullable().exactOptional(),
    procedureUri: z.string().nullable().exactOptional(),
    statutoryInstrument: LaidPaperSummarySchema.exactOptional(),
    statutoryInstrumentPaperId: z.string().nullable().exactOptional(),
    statutoryInstrumentPaperName: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ProposedNegativeStatutoryInstrument' })

export type ProposedNegativeStatutoryInstrument = z.infer<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: ProposedNegativeStatutoryInstrumentSchema.exactOptional(),
  })
  .meta({ ref: 'ProposedNegativeStatutoryInstrumentResource' })

export type ProposedNegativeStatutoryInstrumentResource = z.infer<
  typeof ProposedNegativeStatutoryInstrumentResourceSchema
>

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = z
  .strictObject({
    items: z.array(ProposedNegativeStatutoryInstrumentResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'ProposedNegativeStatutoryInstrumentResourceCollection' })

export type ProposedNegativeStatutoryInstrumentResourceCollection = z.infer<
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentSchema = z
  .strictObject({
    commonsLayingDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    commonsPublishedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    departmentId: z.int32().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    layingBodyDepartment: DepartmentSchema.exactOptional(),
    layingBodyId: z.string().nullable().exactOptional(),
    layingBodyName: z.string().nullable().exactOptional(),
    link: z.string().nullable().exactOptional(),
    lordsLayingDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lordsPublishedDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    paperComingIntoForceDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    paperComingIntoForceNote: z.string().nullable().exactOptional(),
    paperMadeDate: z.iso.datetime({ offset: true }).exactOptional(),
    paperNumber: z.int32().nullable().exactOptional(),
    paperPrefix: z.string().nullable().exactOptional(),
    paperYear: z.string().nullable().exactOptional(),
    procedure: ProcedureSchema.exactOptional(),
    procedureName: z.string().nullable().exactOptional(),
    procedureUri: z.string().nullable().exactOptional(),
    proposedNegativeStatutoryInstrument: LaidPaperSummarySchema.exactOptional(),
    proposedNegativeStatutoryInstrumentPaperId: z.string().nullable().exactOptional(),
    proposedNegativeStatutoryInstrumentPaperName: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'StatutoryInstrument' })

export type StatutoryInstrument = z.infer<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: StatutoryInstrumentSchema.exactOptional(),
  })
  .meta({ ref: 'StatutoryInstrumentResource' })

export type StatutoryInstrumentResource = z.infer<typeof StatutoryInstrumentResourceSchema>

export const StatutoryInstrumentResourceCollectionSchema = z
  .strictObject({
    items: z.array(StatutoryInstrumentResourceSchema).nullable().exactOptional(),
    itemsPerPage: z.int32().exactOptional(),
    links: z.array(LinkSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'StatutoryInstrumentResourceCollection' })

export type StatutoryInstrumentResourceCollection = z.infer<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = z
  .enum(['DraftAffirmative', 'DraftNegative', 'MadeAffirmative', 'MadeNegative'])
  .meta({ ref: 'StatutoryInstrumentType' })

export type StatutoryInstrumentType = z.infer<typeof StatutoryInstrumentTypeSchema>
