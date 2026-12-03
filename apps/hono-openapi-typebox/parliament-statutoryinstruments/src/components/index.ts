import { Type, type Static } from 'typebox'

export const HouseSchema = Type.Union([Type.Literal('Commons'), Type.Literal('Lords')], {
  ref: 'House',
})

export type House = Static<typeof HouseSchema>

export const BusinessItemHouseSchema = Type.Object(
  {
    house: Type.Optional(HouseSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BusinessItemHouse', additionalProperties: false },
)

export type BusinessItemHouse = Static<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = Type.Union(
  [Type.Literal('StatutoryInstrument'), Type.Literal('ProposedNegative')],
  { ref: 'LaidPaperType' },
)

export type LaidPaperType = Static<typeof LaidPaperTypeSchema>

export const BusinessItemSchema = Type.Object(
  {
    businessItemUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    houseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    houseName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    houseUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    houses: Type.Optional(Type.Union([Type.Array(BusinessItemHouseSchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    itemDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    laidPaperType: Type.Optional(LaidPaperTypeSchema),
    link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedureStepId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedureStepUri: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    sequence: Type.Optional(Type.Integer()),
    statutoryInstrumentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statutoryInstrumentUri: Type.Optional(
      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    ),
    stepName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    workpackageProcedureUri: Type.Optional(
      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    ),
  },
  { ref: 'BusinessItem', additionalProperties: false },
)

export type BusinessItem = Static<typeof BusinessItemSchema>

export const LinkSchema = Type.Object(
  {
    href: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Link', additionalProperties: false },
)

export type Link = Static<typeof LinkSchema>

export const BusinessItemResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(BusinessItemSchema),
  },
  { ref: 'BusinessItemResource', additionalProperties: false },
)

export type BusinessItemResource = Static<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(BusinessItemResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'BusinessItemResourceCollection', additionalProperties: false },
)

export type BusinessItemResourceCollection = Static<typeof BusinessItemResourceCollectionSchema>

export const DepartmentSchema = Type.Object(
  {
    departmentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Department', additionalProperties: false },
)

export type Department = Static<typeof DepartmentSchema>

export const LaidPaperSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LaidPaperSummary', additionalProperties: false },
)

export type LaidPaperSummary = Static<typeof LaidPaperSummarySchema>

export const LayingBodySchema = Type.Object(
  {
    departmentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LayingBody', additionalProperties: false },
)

export type LayingBody = Static<typeof LayingBodySchema>

export const LayingBodyResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(LayingBodySchema),
  },
  { ref: 'LayingBodyResource', additionalProperties: false },
)

export type LayingBodyResource = Static<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(LayingBodyResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'LayingBodyResourceCollection', additionalProperties: false },
)

export type LayingBodyResourceCollection = Static<typeof LayingBodyResourceCollectionSchema>

export const ParliamentaryProcessSchema = Type.Union(
  [Type.Literal('NotConcluded'), Type.Literal('Concluded')],
  { ref: 'ParliamentaryProcess' },
)

export type ParliamentaryProcess = Static<typeof ParliamentaryProcessSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Any() },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const ProcedureSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Procedure', additionalProperties: false },
)

export type Procedure = Static<typeof ProcedureSchema>

export const ProcedureDetailsSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProcedureDetails', additionalProperties: false },
)

export type ProcedureDetails = Static<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(ProcedureDetailsSchema),
  },
  { ref: 'ProcedureDetailsResource', additionalProperties: false },
)

export type ProcedureDetailsResource = Static<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(ProcedureSchema),
  },
  { ref: 'ProcedureResource', additionalProperties: false },
)

export type ProcedureResource = Static<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(ProcedureResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'ProcedureResourceCollection', additionalProperties: false },
)

export type ProcedureResourceCollection = Static<typeof ProcedureResourceCollectionSchema>

export const ProposedNegativeStatutoryInstrumentSchema = Type.Object(
  {
    commonsLayingDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    commonsPublishedDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    departmentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layingBodyDepartment: Type.Optional(DepartmentSchema),
    layingBodyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layingBodyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lordsLayingDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lordsPublishedDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedure: Type.Optional(ProcedureSchema),
    procedureName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedureUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statutoryInstrument: Type.Optional(LaidPaperSummarySchema),
    statutoryInstrumentPaperId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    statutoryInstrumentPaperName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProposedNegativeStatutoryInstrument', additionalProperties: false },
)

export type ProposedNegativeStatutoryInstrument = Static<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(ProposedNegativeStatutoryInstrumentSchema),
  },
  { ref: 'ProposedNegativeStatutoryInstrumentResource', additionalProperties: false },
)

export type ProposedNegativeStatutoryInstrumentResource = Static<
  typeof ProposedNegativeStatutoryInstrumentResourceSchema
>

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Union([Type.Array(ProposedNegativeStatutoryInstrumentResourceSchema), Type.Null()]),
    ),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'ProposedNegativeStatutoryInstrumentResourceCollection', additionalProperties: false },
)

export type ProposedNegativeStatutoryInstrumentResourceCollection = Static<
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentSchema = Type.Object(
  {
    commonsLayingDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    commonsPublishedDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    departmentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layingBodyDepartment: Type.Optional(DepartmentSchema),
    layingBodyId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layingBodyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lordsLayingDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lordsPublishedDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paperComingIntoForceDate: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    paperComingIntoForceNote: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paperMadeDate: Type.Optional(Type.String({ format: 'date-time' })),
    paperNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    paperPrefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paperYear: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedure: Type.Optional(ProcedureSchema),
    procedureName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    procedureUri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proposedNegativeStatutoryInstrument: Type.Optional(LaidPaperSummarySchema),
    proposedNegativeStatutoryInstrumentPaperId: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    proposedNegativeStatutoryInstrumentPaperName: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StatutoryInstrument', additionalProperties: false },
)

export type StatutoryInstrument = Static<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(StatutoryInstrumentSchema),
  },
  { ref: 'StatutoryInstrumentResource', additionalProperties: false },
)

export type StatutoryInstrumentResource = Static<typeof StatutoryInstrumentResourceSchema>

export const StatutoryInstrumentResourceCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Union([Type.Array(StatutoryInstrumentResourceSchema), Type.Null()])),
    itemsPerPage: Type.Optional(Type.Integer()),
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'StatutoryInstrumentResourceCollection', additionalProperties: false },
)

export type StatutoryInstrumentResourceCollection = Static<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = Type.Union(
  [
    Type.Literal('DraftAffirmative'),
    Type.Literal('DraftNegative'),
    Type.Literal('MadeAffirmative'),
    Type.Literal('MadeNegative'),
  ],
  { ref: 'StatutoryInstrumentType' },
)

export type StatutoryInstrumentType = Static<typeof StatutoryInstrumentTypeSchema>
