import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const HouseSchema = v.picklist(['Commons', 'Lords'])

export type House = v.InferOutput<typeof HouseSchema>

export const BusinessItemHouseSchema = v.partial(
  v.strictObject({ house: HouseSchema, name: v.nullable(v.string()) }),
)

export type BusinessItemHouse = v.InferOutput<typeof BusinessItemHouseSchema>

export const BusinessItemSchema = v.partial(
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
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const GovernmentOrganisationSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type GovernmentOrganisation = v.InferOutput<typeof GovernmentOrganisationSchema>

export const GovernmentOrganisationResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: GovernmentOrganisationSchema }),
)

export type GovernmentOrganisationResource = v.InferOutput<
  typeof GovernmentOrganisationResourceSchema
>

export const GovernmentOrganisationResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(GovernmentOrganisationResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type GovernmentOrganisationResourceCollection = v.InferOutput<
  typeof GovernmentOrganisationResourceCollectionSchema
>

export const ParliamentaryConclusionSchema = v.picklist(['NotConcluded', 'CanRatify', 'CantRatify'])

export type ParliamentaryConclusion = v.InferOutput<typeof ParliamentaryConclusionSchema>

export const ParliamentaryProcessSchema = v.picklist(['NotConcluded', 'Concluded'])

export type ParliamentaryProcess = v.InferOutput<typeof ParliamentaryProcessSchema>

export const SeriesMembershipSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesMembership = v.InferOutput<typeof SeriesMembershipSchema>

export const SeriesMembershipResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: SeriesMembershipSchema }),
)

export type SeriesMembershipResource = v.InferOutput<typeof SeriesMembershipResourceSchema>

export const SeriesMembershipResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SeriesMembershipResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesMembershipResourceCollection = v.InferOutput<
  typeof SeriesMembershipResourceCollectionSchema
>

export const SeriesMembershipTypeSchema = v.picklist([
  'CountrySeriesMembership',
  'EuropeanUnionSeriesMembership',
  'MiscellaneousSeriesMembership',
])

export type SeriesMembershipType = v.InferOutput<typeof SeriesMembershipTypeSchema>

export const TreatySeriesMembershipSchema = v.partial(
  v.strictObject({
    citation: v.nullable(v.string()),
    seriesMembershipType: SeriesMembershipTypeSchema,
    uri: v.nullable(v.pipe(v.string(), v.url())),
  }),
)

export type TreatySeriesMembership = v.InferOutput<typeof TreatySeriesMembershipSchema>

export const TreatySchema = v.partial(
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
)

export type Treaty = v.InferOutput<typeof TreatySchema>

export const TreatyResourceSchema = v.partial(
  v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: TreatySchema }),
)

export type TreatyResource = v.InferOutput<typeof TreatyResourceSchema>

export const TreatyResourceCollectionSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(TreatyResourceSchema)),
    itemsPerPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    links: v.nullable(v.array(LinkSchema)),
    totalResults: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TreatyResourceCollection = v.InferOutput<typeof TreatyResourceCollectionSchema>

export const getApiBusinessItemIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.nullable(v.string()), v.description('Business item with the ID specified')),
  }),
  response: BusinessItemResourceSchema,
})

export const getApiGovernmentOrganisationHandler = defineHandler({
  response: GovernmentOrganisationResourceCollectionSchema,
})

export const getApiSeriesMembershipHandler = defineHandler({
  response: SeriesMembershipResourceCollectionSchema,
})

export const getApiTreatyHandler = defineHandler({
  query: v.partial(
    v.object({
      SearchText: v.pipe(
        v.nullable(v.string()),
        v.description('Treaties which contains the search text specified'),
      ),
      GovernmentOrganisationId: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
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
          ),
        ),
        v.description('Treaties with the government organisation id specified'),
      ),
      Series: SeriesMembershipTypeSchema,
      ParliamentaryProcess: ParliamentaryProcessSchema,
      DebateScheduled: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Treaties which contain a scheduled debate'),
      ),
      MotionToNotRatify: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Treaties which contain a motion to not ratify'),
      ),
      RecommendedNotRatify: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Treaties which are recommended to not ratify'),
      ),
      House: HouseSchema,
      Skip: v.pipe(
        v.pipe(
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
        v.description('The number of records to skip from the first, default is 0'),
      ),
      Take: v.pipe(
        v.pipe(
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
        v.description('The number of records to return, default is 20'),
      ),
    }),
  ),
  response: TreatyResourceCollectionSchema,
})

export const getApiTreatyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.nullable(v.string()), v.description('Treaty with ID specified')),
  }),
  response: TreatyResourceSchema,
})

export const getApiTreatyIdBusinessItemsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.nullable(v.string()),
      v.description('Business items belonging to treaty with the ID specified'),
    ),
  }),
  response: BusinessItemResourceCollectionSchema,
})
