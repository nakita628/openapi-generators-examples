import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CategorySchema = Schema.Struct({
  category_type: Schema.String.annotate({
    description: 'The type of category. (E.g. tech, incentive, regulation, user)',
  }),
  code: Schema.String.annotate({ description: 'The code used to identify the category' }),
  title: Schema.String.annotate({ description: 'The full name of the category' }),
}).annotate({ description: 'A category that the law applies to' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const InputsSchema = Schema.Struct({}).annotate({
  description: 'The parameters that were passed to the API',
})

export type Inputs = Schema.Schema.Type<typeof InputsSchema>

export const MetadataSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If the request returns an array of results, this is the number of results returned in the array',
    }),
  ),
  version: Schema.String.annotate({ description: 'This is the version of the api' }),
}).annotate({ description: 'The identifying metadata.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const FullCategorySchema = Schema.Struct({
  category_type: Schema.String.annotate({
    description: 'The type of category. (E.g. tech, incentive, regulation, user)',
  }),
  code: Schema.String.annotate({ description: 'The code used to identify the category' }),
  help_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short description of what the law category encompasses',
    }),
  ),
  sort_order: Schema.String.annotate({ description: 'The sort order for the categories' }),
  title: Schema.String.annotate({ description: 'The full name of the category' }),
})

export type FullCategory = Schema.Schema.Type<typeof FullCategorySchema>

export const CategoryResultsSchema = Schema.Struct({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: Schema.Array(FullCategorySchema).annotate({
    description: 'The array of law categories returned',
  }),
})

export type CategoryResults = Schema.Schema.Type<typeof CategoryResultsSchema>

export const PocSchema = Schema.Struct({
  agency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The agency that the contact represents' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The contacts email address' })),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'The contacts fax number' })),
  name: Schema.String.annotate({ description: 'The name of the contact' }),
  state: Schema.String.annotate({
    description:
      "The state in which the contact is based ('US' for Federal laws and 'DC' for the District of Columbia)",
  }),
  telephone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The contacts phone number' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job title of the contact' }),
  ),
  web_page: Schema.optionalKey(Schema.String.annotate({ description: 'The contacts webpage' })),
})

export type Poc = Schema.Schema.Type<typeof PocSchema>

export const LawReferenceSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'The context of the reference' }),
  url: Schema.String.annotate({ description: 'The url linking to the reference.' }),
}).annotate({
  description:
    'The URL associated with any bill or legislative reference included in the description.',
})

export type LawReference = Schema.Schema.Type<typeof LawReferenceSchema>

export const LawTopicsSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The database id of the law topic',
  }),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The sort order of the law topic',
  }),
  title: Schema.String.annotate({ description: 'The name of the law topic' }),
}).annotate({
  description:
    'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
})

export type LawTopics = Schema.Schema.Type<typeof LawTopicsSchema>

export const LawTypeSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'The code used to identify the law type' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The id of the law type' }),
  title: Schema.String.annotate({ description: 'The name of the law type' }),
}).annotate({
  description:
    'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
})

export type LawType = Schema.Schema.Type<typeof LawTypeSchema>

export const LawSchema = Schema.Struct({
  agency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The agency with primary responsibility for federal incentives/regulations.',
    }),
  ),
  amended_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date the incentive/law/regulation was updated through new legislation or rulemaking.',
    }),
  ),
  archived_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date that an incentive/law/regulation is no longer relevant to the database. This may include longstanding Executive Orders or laws requiring legislative studies that have been completed.',
    }),
  ),
  categories: Schema.Array(CategorySchema).annotate({
    description: 'The various law categories that apply to this law',
  }),
  contacts: Schema.optionalKey(
    Schema.Array(PocSchema).annotate({
      description: 'The contacts for the given law, returned only if the parameter poc is true',
    }),
  ),
  enacted_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date the enacting legislation (if applicable) was signed into law.',
    }),
  ),
  expired_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the incentive/law/regulation is set to end.' }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'A unique identifier for this specific incentive/law/regulation.',
  }),
  is_recent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The true or false value used to distinguish between recent federal executive actions (TRUE) and active incentives/laws/regulations (FALSE).',
    }),
  ),
  plaintext: Schema.String.annotate({
    description:
      'Description of the incentive/law/regulation, including applicable legislative references, in <a href="https://guides.github.com/features/mastering-markdown/">markdown formatting</a>',
  }),
  recent_update_or_new: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An indicator if the last significant update was an update or the laws creation.',
    }),
  ),
  references: Schema.Array(LawReferenceSchema).annotate({
    description:
      'The URL associated with any bill or legislative reference included in the description.',
  }),
  repealed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date legislation is enacted or a rulemaking is finalized to repeal the incentive/law/regulation.',
    }),
  ),
  seq_num: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The numerical value assigned to a description to show the order in which it is displayed online within a jurisdiction (state).',
    }),
  ),
  significant_update_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the last significant update to the law was made.' }),
  ),
  state: Schema.String.annotate({
    description: 'The state in which the incentive/law/regulation was enacted and is active.',
  }),
  text: Schema.String.annotate({
    description:
      'Description of the incentive/law/regulation, including applicable legislative references, html formated.',
  }),
  title: Schema.String.annotate({
    description: 'The brief title assigned to the incentive/law/regulation description.',
  }),
  topics: Schema.Array(LawTopicsSchema).annotate({
    description:
      'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
  }),
  type: Schema.String.annotate({
    description:
      'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
  }),
  types: Schema.Array(LawTypeSchema).annotate({ description: 'The types that apply to this law' }),
}).annotate({ description: 'This is a Law' })

export type Law = Schema.Schema.Type<typeof LawSchema>

export const LawResultSchema = Schema.Struct({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: LawSchema,
})

export type LawResult = Schema.Schema.Type<typeof LawResultSchema>

export const LawsResponseSchema = Schema.Struct({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: Schema.Array(LawSchema).annotate({ description: 'The array of laws returned' }),
})

export type LawsResponse = Schema.Schema.Type<typeof LawsResponseSchema>

export const PocResultsSchema = Schema.Struct({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: Schema.Array(PocSchema).annotate({
    description: 'The array of Points of Contacts for the state requested',
  }),
})

export type PocResults = Schema.Schema.Type<typeof PocResultsSchema>

export const getV1OutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      output_format: Schema.Literals(['json', 'xml', 'csv']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      jurisdiction: Schema.optionalKey(Schema.String),
      technology: Schema.optionalKey(Schema.String),
      incentive_type: Schema.optionalKey(Schema.String),
      regulation_type: Schema.optionalKey(Schema.String),
      user_type: Schema.optionalKey(Schema.String),
      poc: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      recent: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      expired: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      law_type: Schema.optionalKey(Schema.String),
      keyword: Schema.optionalKey(Schema.String),
      local: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getV1CategoryListOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      output_format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
      type: Schema.optionalKey(Schema.Literals(['tech', 'user', 'regulation', 'incentive'])),
    }),
  ),
})

export const getV1PocsOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      output_format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
      jurisdiction: Schema.String,
    }),
  ),
})

export const getV1IdOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      output_format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
      poc: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      expired: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})
