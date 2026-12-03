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
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    link: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedureStepId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    procedureStepUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    stepName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    treatyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    treatyUri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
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
        'link',
        'procedureStepId',
        'procedureStepUri',
        'sequence',
        'stepName',
        'treatyId',
        'treatyUri',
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
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const GovernmentOrganisationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type GovernmentOrganisation = Schema.Schema.Type<typeof GovernmentOrganisationSchema>

export const GovernmentOrganisationResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(GovernmentOrganisationSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type GovernmentOrganisationResource = Schema.Schema.Type<
  typeof GovernmentOrganisationResourceSchema
>

export const GovernmentOrganisationResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(GovernmentOrganisationResourceSchema))),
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

export type GovernmentOrganisationResourceCollection = Schema.Schema.Type<
  typeof GovernmentOrganisationResourceCollectionSchema
>

export const ParliamentaryConclusionSchema = Schema.Literals([
  'NotConcluded',
  'CanRatify',
  'CantRatify',
])

export type ParliamentaryConclusion = Schema.Schema.Type<typeof ParliamentaryConclusionSchema>

export const ParliamentaryProcessSchema = Schema.Literals(['NotConcluded', 'Concluded'])

export type ParliamentaryProcess = Schema.Schema.Type<typeof ParliamentaryProcessSchema>

export const SeriesMembershipSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id'].includes(key)),
  ),
)

export type SeriesMembership = Schema.Schema.Type<typeof SeriesMembershipSchema>

export const SeriesMembershipResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(SeriesMembershipSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type SeriesMembershipResource = Schema.Schema.Type<typeof SeriesMembershipResourceSchema>

export const SeriesMembershipResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesMembershipResourceSchema))),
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

export type SeriesMembershipResourceCollection = Schema.Schema.Type<
  typeof SeriesMembershipResourceCollectionSchema
>

export const SeriesMembershipTypeSchema = Schema.Literals([
  'CountrySeriesMembership',
  'EuropeanUnionSeriesMembership',
  'MiscellaneousSeriesMembership',
])

export type SeriesMembershipType = Schema.Schema.Type<typeof SeriesMembershipTypeSchema>

export const TreatySeriesMembershipSchema = Schema.StructWithRest(
  Schema.Struct({
    citation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesMembershipType: Schema.optionalKey(SeriesMembershipTypeSchema),
    uri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['citation', 'seriesMembershipType', 'uri'].includes(key)),
  ),
)

export type TreatySeriesMembership = Schema.Schema.Type<typeof TreatySeriesMembershipSchema>

export const TreatySchema = Schema.StructWithRest(
  Schema.Struct({
    commandPaperNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    commandPaperPrefix: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commonsLayingDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    countrySeriesItemCitation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    countrySeriesMembership: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    debateScheduled: Schema.optionalKey(Schema.NullOr(Schema.String)),
    europeanSeriesItemCitation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    europeanUnionSeriesMembership: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    layingBodyDepartment: Schema.optionalKey(DepartmentSchema),
    layingBodyDepartmentId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    layingBodyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    leadDepartment: Schema.optionalKey(DepartmentSchema),
    leadGovernmentOrganisationDepartmentId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    leadGovernmentOrganisationGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lordsLayingDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    miscSeriesItemCitation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    miscellaneousSeriesMembership: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parliamentaryConclusion: Schema.optionalKey(ParliamentaryConclusionSchema),
    treatySeriesMembership: Schema.optionalKey(TreatySeriesMembershipSchema),
    uri: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
    webLink: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'commandPaperNumber',
        'commandPaperPrefix',
        'commonsLayingDate',
        'countrySeriesItemCitation',
        'countrySeriesMembership',
        'debateScheduled',
        'europeanSeriesItemCitation',
        'europeanUnionSeriesMembership',
        'id',
        'layingBodyDepartment',
        'layingBodyDepartmentId',
        'layingBodyName',
        'leadDepartment',
        'leadGovernmentOrganisationDepartmentId',
        'leadGovernmentOrganisationGroupName',
        'lordsLayingDate',
        'miscSeriesItemCitation',
        'miscellaneousSeriesMembership',
        'name',
        'parliamentaryConclusion',
        'treatySeriesMembership',
        'uri',
        'webLink',
      ].includes(key),
    ),
  ),
)

export type Treaty = Schema.Schema.Type<typeof TreatySchema>

export const TreatyResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(TreatySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type TreatyResource = Schema.Schema.Type<typeof TreatyResourceSchema>

export const TreatyResourceCollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(TreatyResourceSchema))),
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

export type TreatyResourceCollection = Schema.Schema.Type<typeof TreatyResourceCollectionSchema>

export const getApiBusinessItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description: 'Business item with the ID specified',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessItemResourceSchema),
})

export const getApiGovernmentOrganisationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema),
})

export const getApiSeriesMembershipHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SeriesMembershipResourceCollectionSchema),
})

export const getApiTreatyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SearchText: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Treaties which contains the search text specified',
        }),
      ),
      GovernmentOrganisationId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Treaties with the government organisation id specified' }),
      ),
      Series: Schema.optionalKey(SeriesMembershipTypeSchema),
      ParliamentaryProcess: Schema.optionalKey(ParliamentaryProcessSchema),
      DebateScheduled: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Treaties which contain a scheduled debate' }),
      ),
      MotionToNotRatify: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Treaties which contain a motion to not ratify' }),
      ),
      RecommendedNotRatify: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
          ),
        ).annotate({ description: 'Treaties which are recommended to not ratify' }),
      ),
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
          )
          .annotate({ description: 'The number of records to skip from the first, default is 0' }),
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
          )
          .annotate({ description: 'The number of records to return, default is 20' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyResourceCollectionSchema),
})

export const getApiTreatyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({ description: 'Treaty with ID specified' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TreatyResourceSchema),
})

export const getApiTreatyIdBusinessItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description: 'Business items belonging to treaty with the ID specified',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema),
})
