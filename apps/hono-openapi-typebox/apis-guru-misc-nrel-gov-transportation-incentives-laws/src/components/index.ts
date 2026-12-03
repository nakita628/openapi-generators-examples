import { Type, type Static } from 'typebox'

export const CategorySchema = Type.Object(
  {
    category_type: Type.String({
      description: 'The type of category. (E.g. tech, incentive, regulation, user)',
    }),
    code: Type.String({ description: 'The code used to identify the category' }),
    title: Type.String({ description: 'The full name of the category' }),
  },
  { ref: 'Category', description: 'A category that the law applies to' },
)

export type Category = Static<typeof CategorySchema>

export const InputsSchema = Type.Object(
  {},
  { ref: 'Inputs', description: 'The parameters that were passed to the API' },
)

export type Inputs = Static<typeof InputsSchema>

export const MetadataSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'If the request returns an array of results, this is the number of results returned in the array',
      }),
    ),
    version: Type.String({ description: 'This is the version of the api' }),
  },
  { ref: 'Metadata', description: 'The identifying metadata.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const FullCategorySchema = Type.Object(
  {
    category_type: Type.String({
      description: 'The type of category. (E.g. tech, incentive, regulation, user)',
    }),
    code: Type.String({ description: 'The code used to identify the category' }),
    help_text: Type.Optional(
      Type.String({ description: 'A short description of what the law category encompasses' }),
    ),
    sort_order: Type.String({ description: 'The sort order for the categories' }),
    title: Type.String({ description: 'The full name of the category' }),
  },
  { ref: 'FullCategory' },
)

export type FullCategory = Static<typeof FullCategorySchema>

export const CategoryResultsSchema = Type.Object(
  {
    inputs: InputsSchema,
    metadata: MetadataSchema,
    result: Type.Array(FullCategorySchema, { description: 'The array of law categories returned' }),
  },
  { ref: 'CategoryResults' },
)

export type CategoryResults = Static<typeof CategoryResultsSchema>

export const PocSchema = Type.Object(
  {
    agency: Type.Optional(Type.String({ description: 'The agency that the contact represents' })),
    email: Type.Optional(Type.String({ description: 'The contacts email address' })),
    fax: Type.Optional(Type.String({ description: 'The contacts fax number' })),
    name: Type.String({ description: 'The name of the contact' }),
    state: Type.String({
      description:
        "The state in which the contact is based ('US' for Federal laws and 'DC' for the District of Columbia)",
    }),
    telephone: Type.Optional(Type.String({ description: 'The contacts phone number' })),
    title: Type.Optional(Type.String({ description: 'The job title of the contact' })),
    web_page: Type.Optional(Type.String({ description: 'The contacts webpage' })),
  },
  { ref: 'Poc' },
)

export type Poc = Static<typeof PocSchema>

export const LawReferenceSchema = Type.Object(
  {
    description: Type.String({ description: 'The context of the reference' }),
    url: Type.String({ description: 'The url linking to the reference.' }),
  },
  {
    ref: 'LawReference',
    description:
      'The URL associated with any bill or legislative reference included in the description.',
  },
)

export type LawReference = Static<typeof LawReferenceSchema>

export const LawTopicsSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The database id of the law topic' }),
    sort_order: Type.Integer({ description: 'The sort order of the law topic' }),
    title: Type.String({ description: 'The name of the law topic' }),
  },
  {
    ref: 'LawTopics',
    description:
      'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
  },
)

export type LawTopics = Static<typeof LawTopicsSchema>

export const LawTypeSchema = Type.Object(
  {
    code: Type.String({ description: 'The code used to identify the law type' }),
    id: Type.Integer({ description: 'The id of the law type' }),
    title: Type.String({ description: 'The name of the law type' }),
  },
  {
    ref: 'LawType',
    description:
      'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
  },
)

export type LawType = Static<typeof LawTypeSchema>

export const LawSchema = Type.Object(
  {
    agency: Type.Optional(
      Type.String({
        description: 'The agency with primary responsibility for federal incentives/regulations.',
      }),
    ),
    amended_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date the incentive/law/regulation was updated through new legislation or rulemaking.',
      }),
    ),
    archived_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date that an incentive/law/regulation is no longer relevant to the database. This may include longstanding Executive Orders or laws requiring legislative studies that have been completed.',
      }),
    ),
    categories: Type.Array(CategorySchema, {
      description: 'The various law categories that apply to this law',
    }),
    contacts: Type.Optional(
      Type.Array(PocSchema, {
        description: 'The contacts for the given law, returned only if the parameter poc is true',
      }),
    ),
    enacted_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the enacting legislation (if applicable) was signed into law.',
      }),
    ),
    expired_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the incentive/law/regulation is set to end.',
      }),
    ),
    id: Type.Integer({
      description: 'A unique identifier for this specific incentive/law/regulation.',
    }),
    is_recent: Type.Optional(
      Type.Boolean({
        description:
          'The true or false value used to distinguish between recent federal executive actions (TRUE) and active incentives/laws/regulations (FALSE).',
      }),
    ),
    plaintext: Type.String({
      description:
        'Description of the incentive/law/regulation, including applicable legislative references, in <a href="https://guides.github.com/features/mastering-markdown/">markdown formatting</a>',
    }),
    recent_update_or_new: Type.Optional(
      Type.String({
        description:
          'An indicator if the last significant update was an update or the laws creation.',
      }),
    ),
    references: Type.Array(LawReferenceSchema, {
      description:
        'The URL associated with any bill or legislative reference included in the description.',
    }),
    repealed_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date legislation is enacted or a rulemaking is finalized to repeal the incentive/law/regulation.',
      }),
    ),
    seq_num: Type.Optional(
      Type.Integer({
        description:
          'The numerical value assigned to a description to show the order in which it is displayed online within a jurisdiction (state).',
      }),
    ),
    significant_update_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the last significant update to the law was made.',
      }),
    ),
    state: Type.String({
      description: 'The state in which the incentive/law/regulation was enacted and is active.',
    }),
    text: Type.String({
      description:
        'Description of the incentive/law/regulation, including applicable legislative references, html formated.',
    }),
    title: Type.String({
      description: 'The brief title assigned to the incentive/law/regulation description.',
    }),
    topics: Type.Array(LawTopicsSchema, {
      description:
        'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
    }),
    type: Type.String({
      description:
        'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
    }),
    types: Type.Array(LawTypeSchema, { description: 'The types that apply to this law' }),
  },
  { ref: 'Law', description: 'This is a Law' },
)

export type Law = Static<typeof LawSchema>

export const LawResultSchema = Type.Object(
  { inputs: InputsSchema, metadata: MetadataSchema, result: LawSchema },
  { ref: 'LawResult' },
)

export type LawResult = Static<typeof LawResultSchema>

export const LawsResponseSchema = Type.Object(
  {
    inputs: InputsSchema,
    metadata: MetadataSchema,
    result: Type.Array(LawSchema, { description: 'The array of laws returned' }),
  },
  { ref: 'LawsResponse' },
)

export type LawsResponse = Static<typeof LawsResponseSchema>

export const PocResultsSchema = Type.Object(
  {
    inputs: InputsSchema,
    metadata: MetadataSchema,
    result: Type.Array(PocSchema, {
      description: 'The array of Points of Contacts for the state requested',
    }),
  },
  { ref: 'PocResults' },
)

export type PocResults = Static<typeof PocResultsSchema>
