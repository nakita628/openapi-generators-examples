import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const HouseSchema = v.picklist(['Commons', 'Lords'])

export type House = v.InferOutput<typeof HouseSchema>

export const BusinessItemHouseSchema = v.partial(
  v.strictObject({ house: HouseSchema, name: v.nullable(v.string()) }),
)

export type BusinessItemHouse = v.InferOutput<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = v.picklist(['StatutoryInstrument', 'ProposedNegative'])

export type LaidPaperType = v.InferOutput<typeof LaidPaperTypeSchema>

export const BusinessItemSchema = v.partial(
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
)

export type BusinessItem = v.InferOutput<typeof BusinessItemSchema>

export const LinkSchema = v.partial(
  v.strictObject({
    href: v.nullable(v.string()),
    method: v.nullable(v.string()),
    rel: v.nullable(v.string()),
  }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const BusinessItemResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: BusinessItemSchema }),
)

export type BusinessItemResource = v.InferOutput<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(BusinessItemResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BusinessItemResourceCollection = v.InferOutput<
  typeof BusinessItemResourceCollectionSchema
>

export const DepartmentSchema = v.partial(
  v.strictObject({
    departmentId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const LaidPaperSummarySchema = v.partial(
  v.strictObject({ id: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type LaidPaperSummary = v.InferOutput<typeof LaidPaperSummarySchema>

export const LayingBodySchema = v.partial(
  v.strictObject({
    departmentId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type LayingBody = v.InferOutput<typeof LayingBodySchema>

export const LayingBodyResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: LayingBodySchema }),
)

export type LayingBodyResource = v.InferOutput<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(LayingBodyResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type LayingBodyResourceCollection = v.InferOutput<typeof LayingBodyResourceCollectionSchema>

export const ParliamentaryProcessSchema = v.picklist(['NotConcluded', 'Concluded'])

export type ParliamentaryProcess = v.InferOutput<typeof ParliamentaryProcessSchema>

export const ProblemDetailsSchema = v.pipe(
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
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const ProcedureSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type Procedure = v.InferOutput<typeof ProcedureSchema>

export const ProcedureDetailsSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type ProcedureDetails = v.InferOutput<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ProcedureDetailsSchema }),
)

export type ProcedureDetailsResource = v.InferOutput<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: ProcedureSchema }),
)

export type ProcedureResource = v.InferOutput<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ProcedureResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProcedureResourceCollection = v.InferOutput<typeof ProcedureResourceCollectionSchema>

export const ProposedNegativeStatutoryInstrumentSchema = v.partial(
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
)

export type ProposedNegativeStatutoryInstrument = v.InferOutput<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = v.partial(
  v.strictObject({
    links: v.nullable(v.array(LinkSchema)),
    value: ProposedNegativeStatutoryInstrumentSchema,
  }),
)

export type ProposedNegativeStatutoryInstrumentResource = v.InferOutput<
  typeof ProposedNegativeStatutoryInstrumentResourceSchema
>

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ProposedNegativeStatutoryInstrumentResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProposedNegativeStatutoryInstrumentResourceCollection = v.InferOutput<
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentSchema = v.partial(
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
)

export type StatutoryInstrument = v.InferOutput<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: StatutoryInstrumentSchema }),
)

export type StatutoryInstrumentResource = v.InferOutput<typeof StatutoryInstrumentResourceSchema>

export const StatutoryInstrumentResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(StatutoryInstrumentResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type StatutoryInstrumentResourceCollection = v.InferOutput<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = v.picklist([
  'DraftAffirmative',
  'DraftNegative',
  'MadeAffirmative',
  'MadeNegative',
])

export type StatutoryInstrumentType = v.InferOutput<typeof StatutoryInstrumentTypeSchema>

export const getApiV1BusinessItemIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ LaidPaper: LaidPaperTypeSchema })),
  response: BusinessItemResourceSchema,
})

export const getApiV1LayingBodyHandler = defineHandler({
  response: LayingBodyResourceCollectionSchema,
})

export const getApiV1ProcedureHandler = defineHandler({
  response: ProcedureResourceCollectionSchema,
})

export const getApiV1ProcedureIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ProcedureDetailsResourceSchema,
})

export const getApiV1ProposedNegativeStatutoryInstrumentHandler = defineHandler({
  query: v.partial(
    v.object({
      Name: v.string(),
      RecommendedForProcedureChange: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      DepartmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      LayingBodyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
      Skip: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      Take: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
})

export const getApiV1ProposedNegativeStatutoryInstrumentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ProposedNegativeStatutoryInstrumentResourceSchema,
})

export const getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BusinessItemResourceCollectionSchema,
})

export const getApiV1StatutoryInstrumentHandler = defineHandler({
  query: v.partial(
    v.object({
      Name: v.string(),
      StatutoryInstrumentType: StatutoryInstrumentTypeSchema,
      ScheduledDebate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      MotionToStop: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ConcernsRaisedByCommittee: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ParliamentaryProcessConcluded: ParliamentaryProcessSchema,
      DepartmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      LayingBodyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
      House: HouseSchema,
      Skip: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      Take: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: StatutoryInstrumentResourceCollectionSchema,
})

export const getApiV1StatutoryInstrumentIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatutoryInstrumentResourceSchema,
})

export const getApiV1StatutoryInstrumentIdBusinessItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BusinessItemResourceCollectionSchema,
})
