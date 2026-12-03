import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HouseSchema = z.enum(['Commons', 'Lords'])

export type House = z.infer<typeof HouseSchema>

export const BusinessItemHouseSchema = z.strictObject({
  house: HouseSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type BusinessItemHouse = z.infer<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = z.enum(['StatutoryInstrument', 'ProposedNegative'])

export type LaidPaperType = z.infer<typeof LaidPaperTypeSchema>

export const BusinessItemSchema = z.strictObject({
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
  departmentId: z.int32().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Department = z.infer<typeof DepartmentSchema>

export const LaidPaperSummarySchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type LaidPaperSummary = z.infer<typeof LaidPaperSummarySchema>

export const LayingBodySchema = z.strictObject({
  departmentId: z.int32().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type LayingBody = z.infer<typeof LayingBodySchema>

export const LayingBodyResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: LayingBodySchema.exactOptional(),
})

export type LayingBodyResource = z.infer<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = z.strictObject({
  items: z.array(LayingBodyResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type LayingBodyResourceCollection = z.infer<typeof LayingBodyResourceCollectionSchema>

export const ParliamentaryProcessSchema = z.enum(['NotConcluded', 'Concluded'])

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

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const ProcedureSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type Procedure = z.infer<typeof ProcedureSchema>

export const ProcedureDetailsSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type ProcedureDetails = z.infer<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ProcedureDetailsSchema.exactOptional(),
})

export type ProcedureDetailsResource = z.infer<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ProcedureSchema.exactOptional(),
})

export type ProcedureResource = z.infer<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = z.strictObject({
  items: z.array(ProcedureResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type ProcedureResourceCollection = z.infer<typeof ProcedureResourceCollectionSchema>

export const ProposedNegativeStatutoryInstrumentSchema = z.strictObject({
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

export type ProposedNegativeStatutoryInstrument = z.infer<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: ProposedNegativeStatutoryInstrumentSchema.exactOptional(),
})

export type ProposedNegativeStatutoryInstrumentResource = z.infer<
  typeof ProposedNegativeStatutoryInstrumentResourceSchema
>

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = z.strictObject({
  items: z.array(ProposedNegativeStatutoryInstrumentResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type ProposedNegativeStatutoryInstrumentResourceCollection = z.infer<
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentSchema = z.strictObject({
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

export type StatutoryInstrument = z.infer<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: StatutoryInstrumentSchema.exactOptional(),
})

export type StatutoryInstrumentResource = z.infer<typeof StatutoryInstrumentResourceSchema>

export const StatutoryInstrumentResourceCollectionSchema = z.strictObject({
  items: z.array(StatutoryInstrumentResourceSchema).nullable().exactOptional(),
  itemsPerPage: z.int32().exactOptional(),
  links: z.array(LinkSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type StatutoryInstrumentResourceCollection = z.infer<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = z.enum([
  'DraftAffirmative',
  'DraftNegative',
  'MadeAffirmative',
  'MadeNegative',
])

export type StatutoryInstrumentType = z.infer<typeof StatutoryInstrumentTypeSchema>

export const getApiV1BusinessItemIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ LaidPaper: LaidPaperTypeSchema.exactOptional() }),
  response: BusinessItemResourceSchema,
})

export const getApiV1LayingBodyHandler = defineHandler({
  response: LayingBodyResourceCollectionSchema,
})

export const getApiV1ProcedureHandler = defineHandler({
  response: ProcedureResourceCollectionSchema,
})

export const getApiV1ProcedureIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ProcedureDetailsResourceSchema,
})

export const getApiV1ProposedNegativeStatutoryInstrumentHandler = defineHandler({
  query: z.object({
    Name: z.string().exactOptional(),
    RecommendedForProcedureChange: z.stringbool().exactOptional(),
    DepartmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(2147483647),
      )
      .exactOptional(),
    LayingBodyId: z
      .string()
      .regex(/^[a-zA-Z0-9]{8}$/)
      .exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
})

export const getApiV1ProposedNegativeStatutoryInstrumentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ProposedNegativeStatutoryInstrumentResourceSchema,
})

export const getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BusinessItemResourceCollectionSchema,
})

export const getApiV1StatutoryInstrumentHandler = defineHandler({
  query: z.object({
    Name: z.string().exactOptional(),
    StatutoryInstrumentType: StatutoryInstrumentTypeSchema.exactOptional(),
    ScheduledDebate: z.stringbool().exactOptional(),
    MotionToStop: z.stringbool().exactOptional(),
    ConcernsRaisedByCommittee: z.stringbool().exactOptional(),
    ParliamentaryProcessConcluded: ParliamentaryProcessSchema.exactOptional(),
    DepartmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(2147483647),
      )
      .exactOptional(),
    LayingBodyId: z
      .string()
      .regex(/^[a-zA-Z0-9]{8}$/)
      .exactOptional(),
    House: HouseSchema.exactOptional(),
    Skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .exactOptional(),
    Take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: StatutoryInstrumentResourceCollectionSchema,
})

export const getApiV1StatutoryInstrumentIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatutoryInstrumentResourceSchema,
})

export const getApiV1StatutoryInstrumentIdBusinessItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BusinessItemResourceCollectionSchema,
})
