import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const HouseSchema = Schema.Literals(['Commons', 'Lords'])

export type House = Schema.Schema.Type<typeof HouseSchema>

export const BusinessItemHouseSchema = Schema.StructWithRest(
  Schema.Struct({
    house: Schema.optionalKey(HouseSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['house', 'name'].includes(key))),
)

export type BusinessItemHouse = Schema.Schema.Type<typeof BusinessItemHouseSchema>

export const LaidPaperTypeSchema = Schema.Literals(['StatutoryInstrument', 'ProposedNegative'])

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
).check(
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

export type BusinessItem = Schema.Schema.Type<typeof BusinessItemSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'method', 'rel'].includes(key)),
  ),
)

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const BusinessItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(BusinessItemSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type BusinessItemResource = Schema.Schema.Type<typeof BusinessItemResourceSchema>

export const BusinessItemResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(BusinessItemResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['departmentId', 'id', 'name'].includes(key)),
  ),
)

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const LaidPaperSummarySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type LaidPaperSummary = Schema.Schema.Type<typeof LaidPaperSummarySchema>

export const LayingBodySchema = Schema.StructWithRest(
  Schema.Struct({
    departmentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['departmentId', 'id', 'name'].includes(key)),
  ),
)

export type LayingBody = Schema.Schema.Type<typeof LayingBodySchema>

export const LayingBodyResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(LayingBodySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type LayingBodyResource = Schema.Schema.Type<typeof LayingBodyResourceSchema>

export const LayingBodyResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(LayingBodyResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
    ),
  ),
)

export type LayingBodyResourceCollection = Schema.Schema.Type<
  typeof LayingBodyResourceCollectionSchema
>

export const ParliamentaryProcessSchema = Schema.Literals(['NotConcluded', 'Concluded'])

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
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const ProcedureSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'uri'].includes(key)),
  ),
)

export type Procedure = Schema.Schema.Type<typeof ProcedureSchema>

export const ProcedureDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'name', 'uri'].includes(key)),
  ),
)

export type ProcedureDetails = Schema.Schema.Type<typeof ProcedureDetailsSchema>

export const ProcedureDetailsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ProcedureDetailsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type ProcedureDetailsResource = Schema.Schema.Type<typeof ProcedureDetailsResourceSchema>

export const ProcedureResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ProcedureSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type ProcedureResource = Schema.Schema.Type<typeof ProcedureResourceSchema>

export const ProcedureResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(ProcedureResourceSchema))),
    itemsPerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
    ),
  ),
)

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
).check(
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

export type ProposedNegativeStatutoryInstrument = Schema.Schema.Type<
  typeof ProposedNegativeStatutoryInstrumentSchema
>

export const ProposedNegativeStatutoryInstrumentResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(ProposedNegativeStatutoryInstrumentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
    ),
  ),
)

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
).check(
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

export type StatutoryInstrument = Schema.Schema.Type<typeof StatutoryInstrumentSchema>

export const StatutoryInstrumentResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(StatutoryInstrumentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['items', 'itemsPerPage', 'links', 'totalResults'].includes(key),
    ),
  ),
)

export type StatutoryInstrumentResourceCollection = Schema.Schema.Type<
  typeof StatutoryInstrumentResourceCollectionSchema
>

export const StatutoryInstrumentTypeSchema = Schema.Literals([
  'DraftAffirmative',
  'DraftNegative',
  'MadeAffirmative',
  'MadeNegative',
])

export type StatutoryInstrumentType = Schema.Schema.Type<typeof StatutoryInstrumentTypeSchema>

export const getApiV1BusinessItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ LaidPaper: Schema.optionalKey(LaidPaperTypeSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BusinessItemResourceSchema),
})

export const getApiV1LayingBodyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LayingBodyResourceCollectionSchema),
})

export const getApiV1ProcedureHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProcedureResourceCollectionSchema),
})

export const getApiV1ProcedureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProcedureDetailsResourceSchema),
})

export const getApiV1ProposedNegativeStatutoryInstrumentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      RecommendedForProcedureChange: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      DepartmentId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      LayingBodyId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/))),
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceCollectionSchema),
})

export const getApiV1ProposedNegativeStatutoryInstrumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProposedNegativeStatutoryInstrumentResourceSchema),
})

export const getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema),
})

export const getApiV1StatutoryInstrumentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      StatutoryInstrumentType: Schema.optionalKey(StatutoryInstrumentTypeSchema),
      ScheduledDebate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      MotionToStop: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ConcernsRaisedByCommittee: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ParliamentaryProcessConcluded: Schema.optionalKey(ParliamentaryProcessSchema),
      DepartmentId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      LayingBodyId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/))),
      House: Schema.optionalKey(HouseSchema),
      Skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      Take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatutoryInstrumentResourceCollectionSchema),
})

export const getApiV1StatutoryInstrumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatutoryInstrumentResourceSchema),
})

export const getApiV1StatutoryInstrumentIdBusinessItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema),
})
