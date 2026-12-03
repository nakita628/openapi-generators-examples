import { t } from 'elysia'

export const CategorySchema = t.Object(
  {
    category_type: t.String({
      description: 'The type of category. (E.g. tech, incentive, regulation, user)',
    }),
    code: t.String({ description: 'The code used to identify the category' }),
    title: t.String({ description: 'The full name of the category' }),
  },
  { description: 'A category that the law applies to' },
)

export const InputsSchema = t.Object(
  {},
  { description: 'The parameters that were passed to the API' },
)

export const MetadataSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If the request returns an array of results, this is the number of results returned in the array',
      }),
    ),
    version: t.String({ description: 'This is the version of the api' }),
  },
  { description: 'The identifying metadata.' },
)

export const FullCategorySchema = t.Object({
  category_type: t.String({
    description: 'The type of category. (E.g. tech, incentive, regulation, user)',
  }),
  code: t.String({ description: 'The code used to identify the category' }),
  help_text: t.Optional(
    t.String({ description: 'A short description of what the law category encompasses' }),
  ),
  sort_order: t.String({ description: 'The sort order for the categories' }),
  title: t.String({ description: 'The full name of the category' }),
})

export const CategoryResultsSchema = t.Object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: t.Array(FullCategorySchema, { description: 'The array of law categories returned' }),
})

export const PocSchema = t.Object({
  agency: t.Optional(t.String({ description: 'The agency that the contact represents' })),
  email: t.Optional(t.String({ description: 'The contacts email address' })),
  fax: t.Optional(t.String({ description: 'The contacts fax number' })),
  name: t.String({ description: 'The name of the contact' }),
  state: t.String({
    description:
      "The state in which the contact is based ('US' for Federal laws and 'DC' for the District of Columbia)",
  }),
  telephone: t.Optional(t.String({ description: 'The contacts phone number' })),
  title: t.Optional(t.String({ description: 'The job title of the contact' })),
  web_page: t.Optional(t.String({ description: 'The contacts webpage' })),
})

export const LawReferenceSchema = t.Object(
  {
    description: t.String({ description: 'The context of the reference' }),
    url: t.String({ description: 'The url linking to the reference.' }),
  },
  {
    description:
      'The URL associated with any bill or legislative reference included in the description.',
  },
)

export const LawTopicsSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'The database id of the law topic' }),
    sort_order: t.Integer({
      maximum: 9007199254740991,
      description: 'The sort order of the law topic',
    }),
    title: t.String({ description: 'The name of the law topic' }),
  },
  {
    description:
      'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
  },
)

export const LawTypeSchema = t.Object(
  {
    code: t.String({ description: 'The code used to identify the law type' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'The id of the law type' }),
    title: t.String({ description: 'The name of the law type' }),
  },
  {
    description:
      'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
  },
)

export const LawSchema = t.Object(
  {
    agency: t.Optional(
      t.String({
        description: 'The agency with primary responsibility for federal incentives/regulations.',
      }),
    ),
    amended_date: t.Optional(
      t.Date({
        description:
          'The date the incentive/law/regulation was updated through new legislation or rulemaking.',
      }),
    ),
    archived_date: t.Optional(
      t.Date({
        description:
          'The date that an incentive/law/regulation is no longer relevant to the database. This may include longstanding Executive Orders or laws requiring legislative studies that have been completed.',
      }),
    ),
    categories: t.Array(CategorySchema, {
      description: 'The various law categories that apply to this law',
    }),
    contacts: t.Optional(
      t.Array(PocSchema, {
        description: 'The contacts for the given law, returned only if the parameter poc is true',
      }),
    ),
    enacted_date: t.Optional(
      t.Date({
        description: 'The date the enacting legislation (if applicable) was signed into law.',
      }),
    ),
    expired_date: t.Optional(
      t.Date({ description: 'The date the incentive/law/regulation is set to end.' }),
    ),
    id: t.Integer({
      maximum: 9007199254740991,
      description: 'A unique identifier for this specific incentive/law/regulation.',
    }),
    is_recent: t.Optional(
      t.Boolean({
        description:
          'The true or false value used to distinguish between recent federal executive actions (TRUE) and active incentives/laws/regulations (FALSE).',
      }),
    ),
    plaintext: t.String({
      description:
        'Description of the incentive/law/regulation, including applicable legislative references, in <a href="https://guides.github.com/features/mastering-markdown/">markdown formatting</a>',
    }),
    recent_update_or_new: t.Optional(
      t.String({
        description:
          'An indicator if the last significant update was an update or the laws creation.',
      }),
    ),
    references: t.Array(LawReferenceSchema, {
      description:
        'The URL associated with any bill or legislative reference included in the description.',
    }),
    repealed_date: t.Optional(
      t.Date({
        description:
          'The date legislation is enacted or a rulemaking is finalized to repeal the incentive/law/regulation.',
      }),
    ),
    seq_num: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The numerical value assigned to a description to show the order in which it is displayed online within a jurisdiction (state).',
      }),
    ),
    significant_update_date: t.Optional(
      t.Date({ description: 'When the last significant update to the law was made.' }),
    ),
    state: t.String({
      description: 'The state in which the incentive/law/regulation was enacted and is active.',
    }),
    text: t.String({
      description:
        'Description of the incentive/law/regulation, including applicable legislative references, html formated.',
    }),
    title: t.String({
      description: 'The brief title assigned to the incentive/law/regulation description.',
    }),
    topics: t.Array(LawTopicsSchema, {
      description:
        'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
    }),
    type: t.String({
      description:
        'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
    }),
    types: t.Array(LawTypeSchema, { description: 'The types that apply to this law' }),
  },
  { description: 'This is a Law' },
)

export const LawResultSchema = t.Object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: LawSchema,
})

export const LawsResponseSchema = t.Object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: t.Array(LawSchema, { description: 'The array of laws returned' }),
})

export const PocResultsSchema = t.Object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: t.Array(PocSchema, {
    description: 'The array of Points of Contacts for the state requested',
  }),
})
