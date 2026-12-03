import * as v from 'valibot'

export const HouseSchema = v.pipe(v.picklist(['Commons', 'Lords']), v.metadata({ ref: 'House' }))

export type House = v.InferOutput<typeof HouseSchema>

export const BusinessItemHouseSchema = v.pipe(
  v.partial(v.strictObject({ house: HouseSchema, name: v.nullable(v.string()) })),
  v.metadata({ ref: 'BusinessItemHouse' }),
)

export type BusinessItemHouse = v.InferOutput<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = v.pipe(
  v.picklist(['StatutoryInstrument', 'ProposedNegative']),
  v.metadata({ ref: 'LaidPaperType' }),
)

export type LaidPaperType = v.InferOutput<typeof LaidPaperTypeSchema>

export const BusinessItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessItemUri: v.nullable(v.pipe(v.string(), v.url())),
      houseId: v.nullable(v.string()),
      houseName: v.nullable(v.string()),
      houseUri: v.nullable(v.pipe(v.string(), v.url())),
      houses: v.nullable(v.array(BusinessItemHouseSchema)),
      id: v.nullable(v.string()),
      itemDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      laidPaperType: LaidPaperTypeSchema,
      link: v.nullable(v.string()),
      procedureStepId: v.nullable(v.string()),
      procedureStepUri: v.nullable(v.pipe(v.string(), v.url())),
      sequence: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      statutoryInstrumentId: v.nullable(v.string()),
      statutoryInstrumentUri: v.nullable(v.pipe(v.string(), v.url())),
      stepName: v.nullable(v.string()),
      workpackageProcedureUri: v.nullable(v.pipe(v.string(), v.url())),
    }),
  ),
  v.metadata({ ref: 'BusinessItem' }),
)

export type BusinessItem = v.InferOutput<typeof BusinessItemSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.nullable(v.string()),
      method: v.nullable(v.string()),
      rel: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const BusinessItemResourceSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: BusinessItemSchema })),
  v.metadata({ ref: 'BusinessItemResource' }),
)

export type BusinessItemResource = v.InferOutput<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(BusinessItemResourceSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      links: v.nullable(v.array(LinkSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'BusinessItemResourceCollection' }),
)

export type BusinessItemResourceCollection = v.InferOutput<
  typeof BusinessItemResourceCollectionSchema
>

export const DepartmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      departmentId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Department' }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const LaidPaperSummarySchema = v.pipe(
  v.partial(v.strictObject({ id: v.nullable(v.string()), name: v.nullable(v.string()) })),
  v.metadata({ ref: 'LaidPaperSummary' }),
)

export type LaidPaperSummary = v.InferOutput<typeof LaidPaperSummarySchema>

export const LayingBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      departmentId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LayingBody' }),
)

export type LayingBody = v.InferOutput<typeof LayingBodySchema>

export const LayingBodyResourceSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: LayingBodySchema })),
  v.metadata({ ref: 'LayingBodyResource' }),
)

export type LayingBodyResource = v.InferOutput<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(LayingBodyResourceSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      links: v.nullable(v.array(LinkSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'LayingBodyResourceCollection' }),
)

export type LayingBodyResourceCollection = v.InferOutput<typeof LayingBodyResourceCollectionSchema>

export const ParliamentaryProcessSchema = v.pipe(
  v.picklist(['NotConcluded', 'Concluded']),
  v.metadata({ ref: 'ParliamentaryProcess' }),
)

export type ParliamentaryProcess = v.InferOutput<typeof ParliamentaryProcessSchema>

export const ProblemDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        detail: v.nullable(v.string()),
        instance: v.nullable(v.string()),
        status: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        title: v.nullable(v.string()),
        type: v.nullable(v.string()),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProcedureSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Procedure' }),
)

export type Procedure = v.InferOutput<typeof ProcedureSchema>

export const ProcedureDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ProcedureDetails' }),
)

export type ProcedureDetails = v.InferOutput<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ProcedureDetailsSchema }),
  ),
  v.metadata({ ref: 'ProcedureDetailsResource' }),
)

export type ProcedureDetailsResource = v.InferOutput<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ProcedureSchema })),
  v.metadata({ ref: 'ProcedureResource' }),
)

export type ProcedureResource = v.InferOutput<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ProcedureResourceSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      links: v.nullable(v.array(LinkSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ProcedureResourceCollection' }),
)

export type ProcedureResourceCollection = v.InferOutput<typeof ProcedureResourceCollectionSchema>

export const ProposedNegativeStatutoryInstrumentSchema = v.pipe(
  v.partial(
    v.strictObject({
      commonsLayingDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      commonsPublishedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      departmentId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.nullable(v.string()),
      layingBodyDepartment: DepartmentSchema,
      layingBodyId: v.nullable(v.string()),
      layingBodyName: v.nullable(v.string()),
      link: v.nullable(v.string()),
      lordsLayingDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lordsPublishedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.nullable(v.string()),
      procedure: ProcedureSchema,
      procedureName: v.nullable(v.string()),
      procedureUri: v.nullable(v.string()),
      statutoryInstrument: LaidPaperSummarySchema,
      statutoryInstrumentPaperId: v.nullable(v.string()),
      statutoryInstrumentPaperName: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ProposedNegativeStatutoryInstrument' }),
)

export type ProposedNegativeStatutoryInstrument = v.InferOutput<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      links: v.nullable(v.array(LinkSchema)),
      value: ProposedNegativeStatutoryInstrumentSchema,
    }),
  ),
  v.metadata({ ref: 'ProposedNegativeStatutoryInstrumentResource' }),
)

export type ProposedNegativeStatutoryInstrumentResource = v.InferOutput<
  typeof ProposedNegativeStatutoryInstrumentResourceSchema
>

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(ProposedNegativeStatutoryInstrumentResourceSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      links: v.nullable(v.array(LinkSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ProposedNegativeStatutoryInstrumentResourceCollection' }),
)

export type ProposedNegativeStatutoryInstrumentResourceCollection = v.InferOutput<
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentSchema = v.pipe(
  v.partial(
    v.strictObject({
      commonsLayingDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      commonsPublishedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      departmentId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.nullable(v.string()),
      layingBodyDepartment: DepartmentSchema,
      layingBodyId: v.nullable(v.string()),
      layingBodyName: v.nullable(v.string()),
      link: v.nullable(v.string()),
      lordsLayingDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lordsPublishedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.nullable(v.string()),
      paperComingIntoForceDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      paperComingIntoForceNote: v.nullable(v.string()),
      paperMadeDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      paperNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      paperPrefix: v.nullable(v.string()),
      paperYear: v.nullable(v.string()),
      procedure: ProcedureSchema,
      procedureName: v.nullable(v.string()),
      procedureUri: v.nullable(v.string()),
      proposedNegativeStatutoryInstrument: LaidPaperSummarySchema,
      proposedNegativeStatutoryInstrumentPaperId: v.nullable(v.string()),
      proposedNegativeStatutoryInstrumentPaperName: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'StatutoryInstrument' }),
)

export type StatutoryInstrument = v.InferOutput<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: StatutoryInstrumentSchema }),
  ),
  v.metadata({ ref: 'StatutoryInstrumentResource' }),
)

export type StatutoryInstrumentResource = v.InferOutput<typeof StatutoryInstrumentResourceSchema>

export const StatutoryInstrumentResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(StatutoryInstrumentResourceSchema)),
      itemsPerPage: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      links: v.nullable(v.array(LinkSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'StatutoryInstrumentResourceCollection' }),
)

export type StatutoryInstrumentResourceCollection = v.InferOutput<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = v.pipe(
  v.picklist(['DraftAffirmative', 'DraftNegative', 'MadeAffirmative', 'MadeNegative']),
  v.metadata({ ref: 'StatutoryInstrumentType' }),
)

export type StatutoryInstrumentType = v.InferOutput<typeof StatutoryInstrumentTypeSchema>
