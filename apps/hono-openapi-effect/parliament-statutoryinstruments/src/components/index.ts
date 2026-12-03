import { Schema } from 'effect'

export const HouseSchema = Schema.Literals(['Commons', 'Lords']).annotate({ identifier: 'House' })

export type House = Schema.Schema.Type<typeof HouseSchema>

export const BusinessItemHouseSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['house', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BusinessItemHouse' })

export type BusinessItemHouse = Schema.Schema.Type<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = Schema.Literals([
  'StatutoryInstrument',
  'ProposedNegative',
]).annotate({ identifier: 'LaidPaperType' })

export type LaidPaperType = Schema.Schema.Type<typeof LaidPaperTypeSchema>

export const BusinessItemSchema = Schema.StructWithRest(
  Schema.Struct({
    businessItemUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    houseId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    houseName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    houseUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    houses: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessItemHouseSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    itemDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    laidPaperType: Schema.optionalKey(LaidPaperTypeSchema),
    link: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedureStepId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedureStepUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    statutoryInstrumentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statutoryInstrumentUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    stepName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    workpackageProcedureUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'businessItemUri',
          'houseId',
          'houseName',
          'houseUri',
          'houses',
          'id',
          'itemDate',
          'laidPaperType',
          'link',
          'procedureStepId',
          'procedureStepUri',
          'sequence',
          'statutoryInstrumentId',
          'statutoryInstrumentUri',
          'stepName',
          'workpackageProcedureUri',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessItem' })

export type BusinessItem = Schema.Schema.Type<typeof BusinessItemSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['href', 'method', 'rel'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const BusinessItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(BusinessItemSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BusinessItemResource' })

export type BusinessItemResource = Schema.Schema.Type<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessItemResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BusinessItemResourceCollection' })

export type BusinessItemResourceCollection = Schema.Schema.Type<
  typeof BusinessItemResourceCollectionSchema
>

export const DepartmentSchema = Schema.StructWithRest(
  Schema.Struct({
    departmentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['departmentId', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Department' })

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const LaidPaperSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'LaidPaperSummary' })

export type LaidPaperSummary = Schema.Schema.Type<typeof LaidPaperSummarySchema>

export const LayingBodySchema = Schema.StructWithRest(
  Schema.Struct({
    departmentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['departmentId', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LayingBody' })

export type LayingBody = Schema.Schema.Type<typeof LayingBodySchema>

export const LayingBodyResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(LayingBodySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LayingBodyResource' })

export type LayingBodyResource = Schema.Schema.Type<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(LayingBodyResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LayingBodyResourceCollection' })

export type LayingBodyResourceCollection = Schema.Schema.Type<
  typeof LayingBodyResourceCollectionSchema
>

export const ParliamentaryProcessSchema = Schema.Literals(['NotConcluded', 'Concluded']).annotate({
  identifier: 'ParliamentaryProcess',
})

export type ParliamentaryProcess = Schema.Schema.Type<typeof ParliamentaryProcessSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ identifier: 'ProblemDetails' })

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const ProcedureSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'uri'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Procedure' })

export type Procedure = Schema.Schema.Type<typeof ProcedureSchema>

export const ProcedureDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name', 'uri'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProcedureDetails' })

export type ProcedureDetails = Schema.Schema.Type<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ProcedureDetailsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProcedureDetailsResource' })

export type ProcedureDetailsResource = Schema.Schema.Type<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ProcedureSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProcedureResource' })

export type ProcedureResource = Schema.Schema.Type<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ProcedureResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProcedureResourceCollection' })

export type ProcedureResourceCollection = Schema.Schema.Type<
  typeof ProcedureResourceCollectionSchema
>

export const ProposedNegativeStatutoryInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    commonsLayingDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    commonsPublishedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    departmentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    layingBodyDepartment: Schema.optionalKey(DepartmentSchema),
    layingBodyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    layingBodyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    link: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lordsLayingDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lordsPublishedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedure: Schema.optionalKey(ProcedureSchema),
    procedureName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedureUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statutoryInstrument: Schema.optionalKey(LaidPaperSummarySchema),
    statutoryInstrumentPaperId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    statutoryInstrumentPaperName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'commonsLayingDate',
          'commonsPublishedDate',
          'departmentId',
          'id',
          'layingBodyDepartment',
          'layingBodyId',
          'layingBodyName',
          'link',
          'lordsLayingDate',
          'lordsPublishedDate',
          'name',
          'procedure',
          'procedureName',
          'procedureUri',
          'statutoryInstrument',
          'statutoryInstrumentPaperId',
          'statutoryInstrumentPaperName',
          'uri',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProposedNegativeStatutoryInstrument' })

export type ProposedNegativeStatutoryInstrument = Schema.Schema.Type<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ProposedNegativeStatutoryInstrumentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProposedNegativeStatutoryInstrumentResource' })

export type ProposedNegativeStatutoryInstrumentResource = Schema.Schema.Type<
  typeof ProposedNegativeStatutoryInstrumentResourceSchema
>

export const ProposedNegativeStatutoryInstrumentResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ProposedNegativeStatutoryInstrumentResourceSchema)),
    ),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProposedNegativeStatutoryInstrumentResourceCollection' })

export type ProposedNegativeStatutoryInstrumentResourceCollection = Schema.Schema.Type<
  typeof ProposedNegativeStatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    commonsLayingDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    commonsPublishedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    departmentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    layingBodyDepartment: Schema.optionalKey(DepartmentSchema),
    layingBodyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    layingBodyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    link: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lordsLayingDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lordsPublishedDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paperComingIntoForceDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    paperComingIntoForceNote: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paperMadeDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    paperNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    paperPrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    paperYear: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedure: Schema.optionalKey(ProcedureSchema),
    procedureName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedureUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proposedNegativeStatutoryInstrument: Schema.optionalKey(LaidPaperSummarySchema),
    proposedNegativeStatutoryInstrumentPaperId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proposedNegativeStatutoryInstrumentPaperName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'commonsLayingDate',
          'commonsPublishedDate',
          'departmentId',
          'id',
          'layingBodyDepartment',
          'layingBodyId',
          'layingBodyName',
          'link',
          'lordsLayingDate',
          'lordsPublishedDate',
          'name',
          'paperComingIntoForceDate',
          'paperComingIntoForceNote',
          'paperMadeDate',
          'paperNumber',
          'paperPrefix',
          'paperYear',
          'procedure',
          'procedureName',
          'procedureUri',
          'proposedNegativeStatutoryInstrument',
          'proposedNegativeStatutoryInstrumentPaperId',
          'proposedNegativeStatutoryInstrumentPaperName',
          'uri',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'StatutoryInstrument' })

export type StatutoryInstrument = Schema.Schema.Type<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(StatutoryInstrumentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StatutoryInstrumentResource' })

export type StatutoryInstrumentResource = Schema.Schema.Type<
  typeof StatutoryInstrumentResourceSchema
>

export const StatutoryInstrumentResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(StatutoryInstrumentResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'StatutoryInstrumentResourceCollection' })

export type StatutoryInstrumentResourceCollection = Schema.Schema.Type<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = Schema.Literals([
  'DraftAffirmative',
  'DraftNegative',
  'MadeAffirmative',
  'MadeNegative',
]).annotate({ identifier: 'StatutoryInstrumentType' })

export type StatutoryInstrumentType = Schema.Schema.Type<typeof StatutoryInstrumentTypeSchema>
