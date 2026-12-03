import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CategorySchema = z
  .object({
    category_type: z
      .string()
      .meta({ description: 'The type of category. (E.g. tech, incentive, regulation, user)' }),
    code: z.string().meta({ description: 'The code used to identify the category' }),
    title: z.string().meta({ description: 'The full name of the category' }),
  })
  .meta({ description: 'A category that the law applies to' })

export type Category = z.infer<typeof CategorySchema>

export const InputsSchema = z
  .object({})
  .meta({ description: 'The parameters that were passed to the API' })

export type Inputs = z.infer<typeof InputsSchema>

export const MetadataSchema = z
  .object({
    count: z
      .int()
      .meta({
        description:
          'If the request returns an array of results, this is the number of results returned in the array',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'This is the version of the api' }),
  })
  .meta({ description: 'The identifying metadata.' })

export type Metadata = z.infer<typeof MetadataSchema>

export const FullCategorySchema = z.object({
  category_type: z
    .string()
    .meta({ description: 'The type of category. (E.g. tech, incentive, regulation, user)' }),
  code: z.string().meta({ description: 'The code used to identify the category' }),
  help_text: z
    .string()
    .meta({ description: 'A short description of what the law category encompasses' })
    .exactOptional(),
  sort_order: z.string().meta({ description: 'The sort order for the categories' }),
  title: z.string().meta({ description: 'The full name of the category' }),
})

export type FullCategory = z.infer<typeof FullCategorySchema>

export const CategoryResultsSchema = z.object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: z.array(FullCategorySchema).meta({ description: 'The array of law categories returned' }),
})

export type CategoryResults = z.infer<typeof CategoryResultsSchema>

export const PocSchema = z.object({
  agency: z
    .string()
    .meta({ description: 'The agency that the contact represents' })
    .exactOptional(),
  email: z.string().meta({ description: 'The contacts email address' }).exactOptional(),
  fax: z.string().meta({ description: 'The contacts fax number' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the contact' }),
  state: z
    .string()
    .meta({
      description:
        "The state in which the contact is based ('US' for Federal laws and 'DC' for the District of Columbia)",
    }),
  telephone: z.string().meta({ description: 'The contacts phone number' }).exactOptional(),
  title: z.string().meta({ description: 'The job title of the contact' }).exactOptional(),
  web_page: z.string().meta({ description: 'The contacts webpage' }).exactOptional(),
})

export type Poc = z.infer<typeof PocSchema>

export const LawReferenceSchema = z
  .object({
    description: z.string().meta({ description: 'The context of the reference' }),
    url: z.string().meta({ description: 'The url linking to the reference.' }),
  })
  .meta({
    description:
      'The URL associated with any bill or legislative reference included in the description.',
  })

export type LawReference = z.infer<typeof LawReferenceSchema>

export const LawTopicsSchema = z
  .object({
    id: z.int().meta({ description: 'The database id of the law topic' }),
    sort_order: z.int().meta({ description: 'The sort order of the law topic' }),
    title: z.string().meta({ description: 'The name of the law topic' }),
  })
  .meta({
    description:
      'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
  })

export type LawTopics = z.infer<typeof LawTopicsSchema>

export const LawTypeSchema = z
  .object({
    code: z.string().meta({ description: 'The code used to identify the law type' }),
    id: z.int().meta({ description: 'The id of the law type' }),
    title: z.string().meta({ description: 'The name of the law type' }),
  })
  .meta({
    description:
      'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
  })

export type LawType = z.infer<typeof LawTypeSchema>

export const LawSchema = z
  .object({
    agency: z
      .string()
      .meta({
        description: 'The agency with primary responsibility for federal incentives/regulations.',
      })
      .exactOptional(),
    amended_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the incentive/law/regulation was updated through new legislation or rulemaking.',
      })
      .exactOptional(),
    archived_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date that an incentive/law/regulation is no longer relevant to the database. This may include longstanding Executive Orders or laws requiring legislative studies that have been completed.',
      })
      .exactOptional(),
    categories: z
      .array(CategorySchema)
      .meta({ description: 'The various law categories that apply to this law' }),
    contacts: z
      .array(PocSchema)
      .meta({
        description: 'The contacts for the given law, returned only if the parameter poc is true',
      })
      .exactOptional(),
    enacted_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date the enacting legislation (if applicable) was signed into law.',
      })
      .exactOptional(),
    expired_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the incentive/law/regulation is set to end.' })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'A unique identifier for this specific incentive/law/regulation.' }),
    is_recent: z
      .boolean()
      .meta({
        description:
          'The true or false value used to distinguish between recent federal executive actions (TRUE) and active incentives/laws/regulations (FALSE).',
      })
      .exactOptional(),
    plaintext: z
      .string()
      .meta({
        description:
          'Description of the incentive/law/regulation, including applicable legislative references, in <a href="https://guides.github.com/features/mastering-markdown/">markdown formatting</a>',
      }),
    recent_update_or_new: z
      .string()
      .meta({
        description:
          'An indicator if the last significant update was an update or the laws creation.',
      })
      .exactOptional(),
    references: z
      .array(LawReferenceSchema)
      .meta({
        description:
          'The URL associated with any bill or legislative reference included in the description.',
      }),
    repealed_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date legislation is enacted or a rulemaking is finalized to repeal the incentive/law/regulation.',
      })
      .exactOptional(),
    seq_num: z
      .int()
      .meta({
        description:
          'The numerical value assigned to a description to show the order in which it is displayed online within a jurisdiction (state).',
      })
      .exactOptional(),
    significant_update_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the last significant update to the law was made.' })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description: 'The state in which the incentive/law/regulation was enacted and is active.',
      }),
    text: z
      .string()
      .meta({
        description:
          'Description of the incentive/law/regulation, including applicable legislative references, html formated.',
      }),
    title: z
      .string()
      .meta({
        description: 'The brief title assigned to the incentive/law/regulation description.',
      }),
    topics: z
      .array(LawTopicsSchema)
      .meta({
        description:
          'For local incentive/regulation descriptions, the category that the incentive/regulation falls under, described below: Infrastructure Requirements, Vehicle Purchase and Infrastructure Development Incentives, Fuel Use Incentives, Parking Incentives, Technical Assistance, Vehicle Acquisition Requirements, Promotion Initiatives, Idle Reduction Requirements, Renewable Fuels Mandates and Standards',
      }),
    type: z
      .string()
      .meta({
        description:
          'The category that the incentive/law/regulation falls under, described below: -State Incentives, -Laws and Regulations, -Utility/Private Incentives',
      }),
    types: z.array(LawTypeSchema).meta({ description: 'The types that apply to this law' }),
  })
  .meta({ description: 'This is a Law' })

export type Law = z.infer<typeof LawSchema>

export const LawResultSchema = z.object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: LawSchema,
})

export type LawResult = z.infer<typeof LawResultSchema>

export const LawsResponseSchema = z.object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: z.array(LawSchema).meta({ description: 'The array of laws returned' }),
})

export type LawsResponse = z.infer<typeof LawsResponseSchema>

export const PocResultsSchema = z.object({
  inputs: InputsSchema,
  metadata: MetadataSchema,
  result: z
    .array(PocSchema)
    .meta({ description: 'The array of Points of Contacts for the state requested' }),
})

export type PocResults = z.infer<typeof PocResultsSchema>

export const getV1OutputFormatHandler = defineHandler({
  param: z.object({ output_format: z.enum(['json', 'xml', 'csv']).default('json') }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    jurisdiction: z.string().exactOptional(),
    technology: z.string().exactOptional(),
    incentive_type: z.string().exactOptional(),
    regulation_type: z.string().exactOptional(),
    user_type: z.string().exactOptional(),
    poc: z.stringbool().default(false).exactOptional(),
    recent: z.stringbool().default(false).exactOptional(),
    expired: z.stringbool().default(false).exactOptional(),
    law_type: z.string().exactOptional(),
    keyword: z.string().exactOptional(),
    local: z.stringbool().default(false).exactOptional(),
  }),
})

export const getV1CategoryListOutputFormatHandler = defineHandler({
  param: z.object({ output_format: z.enum(['json', 'xml']).default('json') }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    type: z.enum(['tech', 'user', 'regulation', 'incentive']).exactOptional(),
  }),
})

export const getV1PocsOutputFormatHandler = defineHandler({
  param: z.object({ output_format: z.enum(['json', 'xml']).default('json') }),
  query: z.object({ api_key: z.string().default('DEMO_KEY'), jurisdiction: z.string() }),
})

export const getV1IdOutputFormatHandler = defineHandler({
  param: z.object({
    output_format: z.enum(['json', 'xml']).default('json'),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    api_key: z.string().default('DEMO_KEY'),
    poc: z.stringbool().default(false).exactOptional(),
    expired: z.stringbool().default(false).exactOptional(),
  }),
})
