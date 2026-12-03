import * as v from 'valibot'

export const CategorySchema = v.pipe(
  v.pipe(
    v.object({
      category_type: v.pipe(
        v.string(),
        v.description('The type of category. (E.g. tech, incentive, regulation, user)'),
      ),
      code: v.pipe(v.string(), v.description('The code used to identify the category')),
      title: v.pipe(v.string(), v.description('The full name of the category')),
    }),
    v.description('A category that the law applies to'),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const InputsSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The parameters that were passed to the API')),
  v.metadata({ ref: 'Inputs' }),
)

export type Inputs = v.InferOutput<typeof InputsSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'If the request returns an array of results, this is the number of results returned in the array',
          ),
        ),
      ),
      version: v.pipe(v.string(), v.description('This is the version of the api')),
    }),
    v.description('The identifying metadata.'),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const FullCategorySchema = v.pipe(
  v.object({
    category_type: v.pipe(
      v.string(),
      v.description('The type of category. (E.g. tech, incentive, regulation, user)'),
    ),
    code: v.pipe(v.string(), v.description('The code used to identify the category')),
    help_text: v.optional(
      v.pipe(v.string(), v.description('A short description of what the law category encompasses')),
    ),
    sort_order: v.pipe(v.string(), v.description('The sort order for the categories')),
    title: v.pipe(v.string(), v.description('The full name of the category')),
  }),
  v.metadata({ ref: 'FullCategory' }),
)

export type FullCategory = v.InferOutput<typeof FullCategorySchema>

export const CategoryResultsSchema = v.pipe(
  v.object({
    inputs: InputsSchema,
    metadata: MetadataSchema,
    result: v.pipe(
      v.array(FullCategorySchema),
      v.description('The array of law categories returned'),
    ),
  }),
  v.metadata({ ref: 'CategoryResults' }),
)

export type CategoryResults = v.InferOutput<typeof CategoryResultsSchema>

export const PocSchema = v.pipe(
  v.object({
    agency: v.optional(v.pipe(v.string(), v.description('The agency that the contact represents'))),
    email: v.optional(v.pipe(v.string(), v.description('The contacts email address'))),
    fax: v.optional(v.pipe(v.string(), v.description('The contacts fax number'))),
    name: v.pipe(v.string(), v.description('The name of the contact')),
    state: v.pipe(
      v.string(),
      v.description(
        "The state in which the contact is based ('US' for Federal laws and 'DC' for the District of Columbia)",
      ),
    ),
    telephone: v.optional(v.pipe(v.string(), v.description('The contacts phone number'))),
    title: v.optional(v.pipe(v.string(), v.description('The job title of the contact'))),
    web_page: v.optional(v.pipe(v.string(), v.description('The contacts webpage'))),
  }),
  v.metadata({ ref: 'Poc' }),
)

export type Poc = v.InferOutput<typeof PocSchema>

export const LawReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.pipe(v.string(), v.description('The context of the reference')),
      url: v.pipe(v.string(), v.description('The url linking to the reference.')),
    }),
    v.description(
      'The URL associated with any bill or legislative reference included in the description.',
    ),
  ),
  v.metadata({ ref: 'LawReference' }),
)

export type LawReference = v.InferOutput<typeof LawReferenceSchema>

export const LawTopicsSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The database id of the law topic'),
      ),
      sort_order: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The sort order of the law topic'),
      ),
      title: v.pipe(v.string(), v.description('The name of the law topic')),
    }),
    v.description(
      'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
    ),
  ),
  v.metadata({ ref: 'LawTopics' }),
)

export type LawTopics = v.InferOutput<typeof LawTopicsSchema>

export const LawTypeSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('The code used to identify the law type')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the law type')),
      title: v.pipe(v.string(), v.description('The name of the law type')),
    }),
    v.description(
      'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
    ),
  ),
  v.metadata({ ref: 'LawType' }),
)

export type LawType = v.InferOutput<typeof LawTypeSchema>

export const LawSchema = v.pipe(
  v.pipe(
    v.object({
      agency: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The agency with primary responsibility for federal incentives/regulations.',
          ),
        ),
      ),
      amended_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date the incentive/law/regulation was updated through new legislation or rulemaking.',
          ),
        ),
      ),
      archived_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date that an incentive/law/regulation is no longer relevant to the database. This may include longstanding Executive Orders or laws requiring legislative studies that have been completed.',
          ),
        ),
      ),
      categories: v.pipe(
        v.array(CategorySchema),
        v.description('The various law categories that apply to this law'),
      ),
      contacts: v.optional(
        v.pipe(
          v.array(PocSchema),
          v.description(
            'The contacts for the given law, returned only if the parameter poc is true',
          ),
        ),
      ),
      enacted_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the enacting legislation (if applicable) was signed into law.'),
        ),
      ),
      expired_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date the incentive/law/regulation is set to end.'),
        ),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A unique identifier for this specific incentive/law/regulation.'),
      ),
      is_recent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The true or false value used to distinguish between recent federal executive actions (TRUE) and active incentives/laws/regulations (FALSE).',
          ),
        ),
      ),
      plaintext: v.pipe(
        v.string(),
        v.description(
          'Description of the incentive/law/regulation, including applicable legislative references, in <a href="https://guides.github.com/features/mastering-markdown/">markdown formatting</a>',
        ),
      ),
      recent_update_or_new: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An indicator if the last significant update was an update or the laws creation.',
          ),
        ),
      ),
      references: v.pipe(
        v.array(LawReferenceSchema),
        v.description(
          'The URL associated with any bill or legislative reference included in the description.',
        ),
      ),
      repealed_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date legislation is enacted or a rulemaking is finalized to repeal the incentive/law/regulation.',
          ),
        ),
      ),
      seq_num: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The numerical value assigned to a description to show the order in which it is displayed online within a jurisdiction (state).',
          ),
        ),
      ),
      significant_update_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the last significant update to the law was made.'),
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description('The state in which the incentive/law/regulation was enacted and is active.'),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Description of the incentive/law/regulation, including applicable legislative references, html formated.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description('The brief title assigned to the incentive/law/regulation description.'),
      ),
      topics: v.pipe(
        v.array(LawTopicsSchema),
        v.description(
          'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
        ),
      ),
      types: v.pipe(v.array(LawTypeSchema), v.description('The types that apply to this law')),
    }),
    v.description('This is a Law'),
  ),
  v.metadata({ ref: 'Law' }),
)

export type Law = v.InferOutput<typeof LawSchema>

export const LawResultSchema = v.pipe(
  v.object({ inputs: InputsSchema, metadata: MetadataSchema, result: LawSchema }),
  v.metadata({ ref: 'LawResult' }),
)

export type LawResult = v.InferOutput<typeof LawResultSchema>

export const LawsResponseSchema = v.pipe(
  v.object({
    inputs: InputsSchema,
    metadata: MetadataSchema,
    result: v.pipe(v.array(LawSchema), v.description('The array of laws returned')),
  }),
  v.metadata({ ref: 'LawsResponse' }),
)

export type LawsResponse = v.InferOutput<typeof LawsResponseSchema>

export const PocResultsSchema = v.pipe(
  v.object({
    inputs: InputsSchema,
    metadata: MetadataSchema,
    result: v.pipe(
      v.array(PocSchema),
      v.description('The array of Points of Contacts for the state requested'),
    ),
  }),
  v.metadata({ ref: 'PocResults' }),
)

export type PocResults = v.InferOutput<typeof PocResultsSchema>
