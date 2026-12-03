import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CategorySchema = type({
  category_type: type('string').describe(
    'The type of category. (E.g. tech, incentive, regulation, user)',
  ),
  code: type('string').describe('The code used to identify the category'),
  title: type('string').describe('The full name of the category'),
}).describe('A category that the law applies to')

export type Category = typeof CategorySchema.infer

export const InputsSchema = type({}).describe('The parameters that were passed to the API')

export type Inputs = typeof InputsSchema.infer

export const MetadataSchema = type({
  'count?': type('number.integer').describe(
    'If the request returns an array of results, this is the number of results returned in the array',
  ),
  version: type('string').describe('This is the version of the api'),
}).describe('The identifying metadata.')

export type Metadata = typeof MetadataSchema.infer

export const FullCategorySchema = type({
  category_type: type('string').describe(
    'The type of category. (E.g. tech, incentive, regulation, user)',
  ),
  code: type('string').describe('The code used to identify the category'),
  'help_text?': type('string').describe('A short description of what the law category encompasses'),
  sort_order: type('string').describe('The sort order for the categories'),
  title: type('string').describe('The full name of the category'),
})

export type FullCategory = typeof FullCategorySchema.infer

export const CategoryResultsSchema = type({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: type(FullCategorySchema).array().describe('The array of law categories returned'),
})

export type CategoryResults = typeof CategoryResultsSchema.infer

export const PocSchema = type({
  'agency?': type('string').describe('The agency that the contact represents'),
  'email?': type('string').describe('The contacts email address'),
  'fax?': type('string').describe('The contacts fax number'),
  name: type('string').describe('The name of the contact'),
  state: type('string').describe(
    "The state in which the contact is based ('US' for Federal laws and 'DC' for the District of Columbia)",
  ),
  'telephone?': type('string').describe('The contacts phone number'),
  'title?': type('string').describe('The job title of the contact'),
  'web_page?': type('string').describe('The contacts webpage'),
})

export type Poc = typeof PocSchema.infer

export const LawReferenceSchema = type({
  description: type('string').describe('The context of the reference'),
  url: type('string').describe('The url linking to the reference.'),
}).describe(
  'The URL associated with any bill or legislative reference included in the description.',
)

export type LawReference = typeof LawReferenceSchema.infer

export const LawTopicsSchema = type({
  id: type('number.integer').describe('The database id of the law topic'),
  sort_order: type('number.integer').describe('The sort order of the law topic'),
  title: type('string').describe('The name of the law topic'),
}).describe(
  'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
)

export type LawTopics = typeof LawTopicsSchema.infer

export const LawTypeSchema = type({
  code: type('string').describe('The code used to identify the law type'),
  id: type('number.integer').describe('The id of the law type'),
  title: type('string').describe('The name of the law type'),
}).describe(
  'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
)

export type LawType = typeof LawTypeSchema.infer

export const LawSchema = type({
  'agency?': type('string').describe(
    'The agency with primary responsibility for federal incentives/regulations.',
  ),
  'amended_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the incentive/law/regulation was updated through new legislation or rulemaking.',
  ),
  'archived_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date that an incentive/law/regulation is no longer relevant to the database. This may include longstanding Executive Orders or laws requiring legislative studies that have been completed.',
  ),
  categories: type(CategorySchema)
    .array()
    .describe('The various law categories that apply to this law'),
  'contacts?': type(PocSchema)
    .array()
    .describe('The contacts for the given law, returned only if the parameter poc is true'),
  'enacted_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the enacting legislation (if applicable) was signed into law.'),
  'expired_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the incentive/law/regulation is set to end.'),
  id: type('number.integer').describe(
    'A unique identifier for this specific incentive/law/regulation.',
  ),
  'is_recent?': type('boolean').describe(
    'The true or false value used to distinguish between recent federal executive actions (TRUE) and active incentives/laws/regulations (FALSE).',
  ),
  plaintext: type('string').describe(
    'Description of the incentive/law/regulation, including applicable legislative references, in <a href="https://guides.github.com/features/mastering-markdown/">markdown formatting</a>',
  ),
  'recent_update_or_new?': type('string').describe(
    'An indicator if the last significant update was an update or the laws creation.',
  ),
  references: type(LawReferenceSchema)
    .array()
    .describe(
      'The URL associated with any bill or legislative reference included in the description.',
    ),
  'repealed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date legislation is enacted or a rulemaking is finalized to repeal the incentive/law/regulation.',
  ),
  'seq_num?': type('number.integer').describe(
    'The numerical value assigned to a description to show the order in which it is displayed online within a jurisdiction (state).',
  ),
  'significant_update_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the last significant update to the law was made.'),
  state: type('string').describe(
    'The state in which the incentive/law/regulation was enacted and is active.',
  ),
  text: type('string').describe(
    'Description of the incentive/law/regulation, including applicable legislative references, html formated.',
  ),
  title: type('string').describe(
    'The brief title assigned to the incentive/law/regulation description.',
  ),
  topics: type(LawTopicsSchema)
    .array()
    .describe(
      'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
    ),
  type: type('string').describe(
    'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
  ),
  types: type(LawTypeSchema).array().describe('The types that apply to this law'),
}).describe('This is a Law')

export type Law = typeof LawSchema.infer

export const LawResultSchema = type({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: LawSchema,
})

export type LawResult = typeof LawResultSchema.infer

export const LawsResponseSchema = type({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: type(LawSchema).array().describe('The array of laws returned'),
})

export type LawsResponse = typeof LawsResponseSchema.infer

export const PocResultsSchema = type({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: type(PocSchema)
    .array()
    .describe('The array of Points of Contacts for the state requested'),
})

export type PocResults = typeof PocResultsSchema.infer

export const getV1OutputFormatHandler = defineHandler({
  param: { '~standard': type({ output_format: "'json' | 'xml' | 'csv'" })['~standard'] },
  query: {
    '~standard': type({
      api_key: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'jurisdiction?': 'string',
      'technology?': 'string',
      'incentive_type?': 'string',
      'regulation_type?': 'string',
      'user_type?': 'string',
      'poc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'law_type?': 'string',
      'keyword?': 'string',
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getV1CategoryListOutputFormatHandler = defineHandler({
  param: { '~standard': type({ output_format: "'json' | 'xml'" })['~standard'] },
  query: {
    '~standard': type({
      api_key: 'string',
      'type?': "'tech' | 'user' | 'regulation' | 'incentive'",
    })['~standard'],
  },
})

export const getV1PocsOutputFormatHandler = defineHandler({
  param: { '~standard': type({ output_format: "'json' | 'xml'" })['~standard'] },
  query: { '~standard': type({ api_key: 'string', jurisdiction: 'string' })['~standard'] },
})

export const getV1IdOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      output_format: "'json' | 'xml'",
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      api_key: 'string',
      'poc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})
