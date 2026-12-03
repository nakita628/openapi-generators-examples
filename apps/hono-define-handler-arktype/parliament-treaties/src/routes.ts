import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const HouseSchema = type("'Commons' | 'Lords'")

export type House = typeof HouseSchema.infer

export const BusinessItemHouseSchema = type({
  'house?': HouseSchema,
  'name?': 'string | null',
  '+': 'reject',
})

export type BusinessItemHouse = typeof BusinessItemHouseSchema.infer

export const BusinessItemSchema = type({
  'businessItemUri?': 'string.url | null',
  'houseId?': 'string | null',
  'houseName?': 'string | null',
  'houseUri?': 'string.url | null',
  'houses?': type(type(BusinessItemHouseSchema).array()).or('null'),
  'id?': 'string | null',
  'itemDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'link?': 'string | null',
  'procedureStepId?': 'string | null',
  'procedureStepUri?': 'string.url | null',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'stepName?': 'string | null',
  'treatyId?': 'string | null',
  'treatyUri?': 'string.url | null',
  'workpackageProcedureUri?': 'string.url | null',
  '+': 'reject',
})

export type BusinessItem = typeof BusinessItemSchema.infer

export const LinkSchema = type({
  'href?': 'string | null',
  'method?': 'string | null',
  'rel?': 'string | null',
  '+': 'reject',
})

export type Link = typeof LinkSchema.infer

export const BusinessItemResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': BusinessItemSchema,
  '+': 'reject',
})

export type BusinessItemResource = typeof BusinessItemResourceSchema.infer

export const BusinessItemResourceCollectionSchema = type({
  'items?': type(type(BusinessItemResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BusinessItemResourceCollection = typeof BusinessItemResourceCollectionSchema.infer

export const DepartmentSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type Department = typeof DepartmentSchema.infer

export const GovernmentOrganisationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type GovernmentOrganisation = typeof GovernmentOrganisationSchema.infer

export const GovernmentOrganisationResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': GovernmentOrganisationSchema,
  '+': 'reject',
})

export type GovernmentOrganisationResource = typeof GovernmentOrganisationResourceSchema.infer

export const GovernmentOrganisationResourceCollectionSchema = type({
  'items?': type(type(GovernmentOrganisationResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GovernmentOrganisationResourceCollection =
  typeof GovernmentOrganisationResourceCollectionSchema.infer

export const ParliamentaryConclusionSchema = type("'NotConcluded' | 'CanRatify' | 'CantRatify'")

export type ParliamentaryConclusion = typeof ParliamentaryConclusionSchema.infer

export const ParliamentaryProcessSchema = type("'NotConcluded' | 'Concluded'")

export type ParliamentaryProcess = typeof ParliamentaryProcessSchema.infer

export const SeriesMembershipSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesMembership = typeof SeriesMembershipSchema.infer

export const SeriesMembershipResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': SeriesMembershipSchema,
  '+': 'reject',
})

export type SeriesMembershipResource = typeof SeriesMembershipResourceSchema.infer

export const SeriesMembershipResourceCollectionSchema = type({
  'items?': type(type(SeriesMembershipResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesMembershipResourceCollection =
  typeof SeriesMembershipResourceCollectionSchema.infer

export const SeriesMembershipTypeSchema = type(
  "'CountrySeriesMembership' | 'EuropeanUnionSeriesMembership' | 'MiscellaneousSeriesMembership'",
)

export type SeriesMembershipType = typeof SeriesMembershipTypeSchema.infer

export const TreatySeriesMembershipSchema = type({
  'citation?': 'string | null',
  'seriesMembershipType?': SeriesMembershipTypeSchema,
  'uri?': 'string.url | null',
  '+': 'reject',
})

export type TreatySeriesMembership = typeof TreatySeriesMembershipSchema.infer

export const TreatySchema = type({
  'commandPaperNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'commandPaperPrefix?': 'string | null',
  'commonsLayingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'countrySeriesItemCitation?': 'string | null',
  'countrySeriesMembership?': 'string.url | null',
  'debateScheduled?': 'string | null',
  'europeanSeriesItemCitation?': 'string | null',
  'europeanUnionSeriesMembership?': 'string.url | null',
  'id?': 'string | null',
  'layingBodyDepartment?': DepartmentSchema,
  'layingBodyDepartmentId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'layingBodyName?': 'string | null',
  'leadDepartment?': DepartmentSchema,
  'leadGovernmentOrganisationDepartmentId?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leadGovernmentOrganisationGroupName?': 'string | null',
  'lordsLayingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'miscSeriesItemCitation?': 'string | null',
  'miscellaneousSeriesMembership?': 'string.url | null',
  'name?': 'string | null',
  'parliamentaryConclusion?': ParliamentaryConclusionSchema,
  'treatySeriesMembership?': TreatySeriesMembershipSchema,
  'uri?': 'string.url | null',
  'webLink?': 'string.url | null',
  '+': 'reject',
})

export type Treaty = typeof TreatySchema.infer

export const TreatyResourceSchema = type({
  'links?': type(type(LinkSchema).array()).or('null'),
  'value?': TreatySchema,
  '+': 'reject',
})

export type TreatyResource = typeof TreatyResourceSchema.infer

export const TreatyResourceCollectionSchema = type({
  'items?': type(type(TreatyResourceSchema).array()).or('null'),
  'itemsPerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'links?': type(type(LinkSchema).array()).or('null'),
  'totalResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type TreatyResourceCollection = typeof TreatyResourceCollectionSchema.infer

export const getApiBusinessItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe('Business item with the ID specified'),
    })['~standard'],
  },
  response: { '~standard': BusinessItemResourceSchema['~standard'] },
})

export const getApiGovernmentOrganisationHandler = defineHandler({
  response: { '~standard': GovernmentOrganisationResourceCollectionSchema['~standard'] },
})

export const getApiSeriesMembershipHandler = defineHandler({
  response: { '~standard': SeriesMembershipResourceCollectionSchema['~standard'] },
})

export const getApiTreatyHandler = defineHandler({
  query: {
    '~standard': type({
      'SearchText?': type('string | null').describe(
        'Treaties which contains the search text specified',
      ),
      'GovernmentOrganisationId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
            ),
        )
          .or('null')
          .describe('Treaties with the government organisation id specified'),
      ),
      'Series?': SeriesMembershipTypeSchema,
      'ParliamentaryProcess?': ParliamentaryProcessSchema,
      'DebateScheduled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Treaties which contain a scheduled debate'),
      ),
      'MotionToNotRatify?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Treaties which contain a motion to not ratify'),
      ),
      'RecommendedNotRatify?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Treaties which are recommended to not ratify'),
      ),
      'House?': HouseSchema,
      'Skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        )
        .describe('The number of records to skip from the first, default is 0'),
      'Take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        )
        .describe('The number of records to return, default is 20'),
    })['~standard'],
  },
  response: { '~standard': TreatyResourceCollectionSchema['~standard'] },
})

export const getApiTreatyIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string | null').describe('Treaty with ID specified') })[
      '~standard'
    ],
  },
  response: { '~standard': TreatyResourceSchema['~standard'] },
})

export const getApiTreatyIdBusinessItemsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe(
        'Business items belonging to treaty with the ID specified',
      ),
    })['~standard'],
  },
  response: { '~standard': BusinessItemResourceCollectionSchema['~standard'] },
})
