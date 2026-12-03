import { t } from 'elysia'

export const HouseSchema = t.UnionEnum(['Commons', 'Lords'], { default: undefined })

export const BusinessItemHouseSchema = t.Object(
  { house: t.Optional(HouseSchema), name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const LaidPaperTypeSchema = t.UnionEnum(['StatutoryInstrument', 'ProposedNegative'], {
  default: undefined,
})

export const BusinessItemSchema = t.Object(
  {
    businessItemUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    houseId: t.Optional(t.Union([t.String(), t.Null()])),
    houseName: t.Optional(t.Union([t.String(), t.Null()])),
    houseUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    houses: t.Optional(t.Union([t.Array(BusinessItemHouseSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    itemDate: t.Optional(t.Union([t.Date(), t.Null()])),
    laidPaperType: t.Optional(LaidPaperTypeSchema),
    link: t.Optional(t.Union([t.String(), t.Null()])),
    procedureStepId: t.Optional(t.Union([t.String(), t.Null()])),
    procedureStepUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    sequence: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    statutoryInstrumentId: t.Optional(t.Union([t.String(), t.Null()])),
    statutoryInstrumentUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    stepName: t.Optional(t.Union([t.String(), t.Null()])),
    workpackageProcedureUri: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LinkSchema = t.Object(
  {
    href: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    rel: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BusinessItemResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(BusinessItemSchema),
  },
  { additionalProperties: false },
)

export const BusinessItemResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(BusinessItemResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const DepartmentSchema = t.Object(
  {
    departmentId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LaidPaperSummarySchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LayingBodySchema = t.Object(
  {
    departmentId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LayingBodyResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(LayingBodySchema),
  },
  { additionalProperties: false },
)

export const LayingBodyResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(LayingBodyResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ParliamentaryProcessSchema = t.UnionEnum(['NotConcluded', 'Concluded'], {
  default: undefined,
})

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Unknown() },
)

export const ProcedureSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProcedureDetailsSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProcedureDetailsResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(ProcedureDetailsSchema),
  },
  { additionalProperties: false },
)

export const ProcedureResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(ProcedureSchema),
  },
  { additionalProperties: false },
)

export const ProcedureResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(ProcedureResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ProposedNegativeStatutoryInstrumentSchema = t.Object(
  {
    commonsLayingDate: t.Optional(t.Union([t.Date(), t.Null()])),
    commonsPublishedDate: t.Optional(t.Union([t.Date(), t.Null()])),
    departmentId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    layingBodyDepartment: t.Optional(DepartmentSchema),
    layingBodyId: t.Optional(t.Union([t.String(), t.Null()])),
    layingBodyName: t.Optional(t.Union([t.String(), t.Null()])),
    link: t.Optional(t.Union([t.String(), t.Null()])),
    lordsLayingDate: t.Optional(t.Union([t.Date(), t.Null()])),
    lordsPublishedDate: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    procedure: t.Optional(ProcedureSchema),
    procedureName: t.Optional(t.Union([t.String(), t.Null()])),
    procedureUri: t.Optional(t.Union([t.String(), t.Null()])),
    statutoryInstrument: t.Optional(LaidPaperSummarySchema),
    statutoryInstrumentPaperId: t.Optional(t.Union([t.String(), t.Null()])),
    statutoryInstrumentPaperName: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProposedNegativeStatutoryInstrumentResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(ProposedNegativeStatutoryInstrumentSchema),
  },
  { additionalProperties: false },
)

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = t.Object(
  {
    items: t.Optional(
      t.Union([t.Array(ProposedNegativeStatutoryInstrumentResourceSchema), t.Null()]),
    ),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StatutoryInstrumentSchema = t.Object(
  {
    commonsLayingDate: t.Optional(t.Union([t.Date(), t.Null()])),
    commonsPublishedDate: t.Optional(t.Union([t.Date(), t.Null()])),
    departmentId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    layingBodyDepartment: t.Optional(DepartmentSchema),
    layingBodyId: t.Optional(t.Union([t.String(), t.Null()])),
    layingBodyName: t.Optional(t.Union([t.String(), t.Null()])),
    link: t.Optional(t.Union([t.String(), t.Null()])),
    lordsLayingDate: t.Optional(t.Union([t.Date(), t.Null()])),
    lordsPublishedDate: t.Optional(t.Union([t.Date(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    paperComingIntoForceDate: t.Optional(t.Union([t.Date(), t.Null()])),
    paperComingIntoForceNote: t.Optional(t.Union([t.String(), t.Null()])),
    paperMadeDate: t.Optional(t.Date()),
    paperNumber: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    paperPrefix: t.Optional(t.Union([t.String(), t.Null()])),
    paperYear: t.Optional(t.Union([t.String(), t.Null()])),
    procedure: t.Optional(ProcedureSchema),
    procedureName: t.Optional(t.Union([t.String(), t.Null()])),
    procedureUri: t.Optional(t.Union([t.String(), t.Null()])),
    proposedNegativeStatutoryInstrument: t.Optional(LaidPaperSummarySchema),
    proposedNegativeStatutoryInstrumentPaperId: t.Optional(t.Union([t.String(), t.Null()])),
    proposedNegativeStatutoryInstrumentPaperName: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StatutoryInstrumentResourceSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(StatutoryInstrumentSchema),
  },
  { additionalProperties: false },
)

export const StatutoryInstrumentResourceCollectionSchema = t.Object(
  {
    items: t.Optional(t.Union([t.Array(StatutoryInstrumentResourceSchema), t.Null()])),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StatutoryInstrumentTypeSchema = t.UnionEnum(
  ['DraftAffirmative', 'DraftNegative', 'MadeAffirmative', 'MadeNegative'],
  { default: undefined },
)
