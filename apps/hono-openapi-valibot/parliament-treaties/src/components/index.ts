import * as v from 'valibot'

export const HouseSchema = v.pipe(v.picklist(['Commons', 'Lords']), v.metadata({ ref: 'House' }))

export type House = v.InferOutput<typeof HouseSchema>

export const BusinessItemHouseSchema = v.pipe(
  v.partial(v.strictObject({ house: HouseSchema, name: v.nullable(v.string()) })),
  v.metadata({ ref: 'BusinessItemHouse' }),
)

export type BusinessItemHouse = v.InferOutput<typeof BusinessItemHouseSchema>

export const BusinessItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      businessItemUri: v.nullable(v.pipe(v.string(), v.url())),
      houseId: v.nullable(v.string()),
      houseName: v.nullable(v.string()),
      houseUri: v.nullable(v.pipe(v.string(), v.url())),
      houses: v.nullable(v.array(BusinessItemHouseSchema)),
      id: v.nullable(v.string()),
      itemDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      link: v.nullable(v.string()),
      procedureStepId: v.nullable(v.string()),
      procedureStepUri: v.nullable(v.pipe(v.string(), v.url())),
      sequence: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      stepName: v.nullable(v.string()),
      treatyId: v.nullable(v.string()),
      treatyUri: v.nullable(v.pipe(v.string(), v.url())),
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
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Department' }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const GovernmentOrganisationSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'GovernmentOrganisation' }),
)

export type GovernmentOrganisation = v.InferOutput<typeof GovernmentOrganisationSchema>

export const GovernmentOrganisationResourceSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: GovernmentOrganisationSchema }),
  ),
  v.metadata({ ref: 'GovernmentOrganisationResource' }),
)

export type GovernmentOrganisationResource = v.InferOutput<
  typeof GovernmentOrganisationResourceSchema
>

export const GovernmentOrganisationResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(GovernmentOrganisationResourceSchema)),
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
  v.metadata({ ref: 'GovernmentOrganisationResourceCollection' }),
)

export type GovernmentOrganisationResourceCollection = v.InferOutput<
  typeof GovernmentOrganisationResourceCollectionSchema
>

export const ParliamentaryConclusionSchema = v.pipe(
  v.picklist(['NotConcluded', 'CanRatify', 'CantRatify']),
  v.metadata({ ref: 'ParliamentaryConclusion' }),
)

export type ParliamentaryConclusion = v.InferOutput<typeof ParliamentaryConclusionSchema>

export const ParliamentaryProcessSchema = v.pipe(
  v.picklist(['NotConcluded', 'Concluded']),
  v.metadata({ ref: 'ParliamentaryProcess' }),
)

export type ParliamentaryProcess = v.InferOutput<typeof ParliamentaryProcessSchema>

export const SeriesMembershipSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'SeriesMembership' }),
)

export type SeriesMembership = v.InferOutput<typeof SeriesMembershipSchema>

export const SeriesMembershipResourceSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: SeriesMembershipSchema }),
  ),
  v.metadata({ ref: 'SeriesMembershipResource' }),
)

export type SeriesMembershipResource = v.InferOutput<typeof SeriesMembershipResourceSchema>

export const SeriesMembershipResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(SeriesMembershipResourceSchema)),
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
  v.metadata({ ref: 'SeriesMembershipResourceCollection' }),
)

export type SeriesMembershipResourceCollection = v.InferOutput<
  typeof SeriesMembershipResourceCollectionSchema
>

export const SeriesMembershipTypeSchema = v.pipe(
  v.picklist([
    'CountrySeriesMembership',
    'EuropeanUnionSeriesMembership',
    'MiscellaneousSeriesMembership',
  ]),
  v.metadata({ ref: 'SeriesMembershipType' }),
)

export type SeriesMembershipType = v.InferOutput<typeof SeriesMembershipTypeSchema>

export const TreatySeriesMembershipSchema = v.pipe(
  v.partial(
    v.strictObject({
      citation: v.nullable(v.string()),
      seriesMembershipType: SeriesMembershipTypeSchema,
      uri: v.nullable(v.pipe(v.string(), v.url())),
    }),
  ),
  v.metadata({ ref: 'TreatySeriesMembership' }),
)

export type TreatySeriesMembership = v.InferOutput<typeof TreatySeriesMembershipSchema>

export const TreatySchema = v.pipe(
  v.partial(
    v.strictObject({
      commandPaperNumber: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      commandPaperPrefix: v.nullable(v.string()),
      commonsLayingDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      countrySeriesItemCitation: v.nullable(v.string()),
      countrySeriesMembership: v.nullable(v.pipe(v.string(), v.url())),
      debateScheduled: v.nullable(v.string()),
      europeanSeriesItemCitation: v.nullable(v.string()),
      europeanUnionSeriesMembership: v.nullable(v.pipe(v.string(), v.url())),
      id: v.nullable(v.string()),
      layingBodyDepartment: DepartmentSchema,
      layingBodyDepartmentId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      layingBodyName: v.nullable(v.string()),
      leadDepartment: DepartmentSchema,
      leadGovernmentOrganisationDepartmentId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      leadGovernmentOrganisationGroupName: v.nullable(v.string()),
      lordsLayingDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      miscSeriesItemCitation: v.nullable(v.string()),
      miscellaneousSeriesMembership: v.nullable(v.pipe(v.string(), v.url())),
      name: v.nullable(v.string()),
      parliamentaryConclusion: ParliamentaryConclusionSchema,
      treatySeriesMembership: TreatySeriesMembershipSchema,
      uri: v.nullable(v.pipe(v.string(), v.url())),
      webLink: v.nullable(v.pipe(v.string(), v.url())),
    }),
  ),
  v.metadata({ ref: 'Treaty' }),
)

export type Treaty = v.InferOutput<typeof TreatySchema>

export const TreatyResourceSchema = v.pipe(
  v.partial(v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: TreatySchema })),
  v.metadata({ ref: 'TreatyResource' }),
)

export type TreatyResource = v.InferOutput<typeof TreatyResourceSchema>

export const TreatyResourceCollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.nullable(v.array(TreatyResourceSchema)),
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
  v.metadata({ ref: 'TreatyResourceCollection' }),
)

export type TreatyResourceCollection = v.InferOutput<typeof TreatyResourceCollectionSchema>
