import * as z from 'zod'

export const ErrorSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'an error description', examples: ['invalid key'] })
      .exactOptional(),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ResultCallsSchema = z
  .object({
    limit: z
      .int()
      .meta({ description: 'number of api calls allowed per month', examples: [100] })
      .exactOptional(),
    limit_reached: z
      .boolean()
      .meta({ description: 'true if monthly limit has been reached', examples: [false] })
      .exactOptional(),
    this_month: z
      .int()
      .meta({ description: 'number of api calls this month', examples: [47] })
      .exactOptional(),
  })
  .meta({ ref: 'result_calls' })

export type ResultCalls = z.infer<typeof ResultCallsSchema>

export const ResultStandardizedCoefficientsSchema = z
  .object({
    coefficient: z
      .int()
      .meta({ description: 'standardized regression coefficient for variable' })
      .exactOptional(),
    variable: z.string().meta({ description: 'name of variable' }).exactOptional(),
  })
  .meta({ ref: 'result_standardized_coefficients' })

export type ResultStandardizedCoefficients = z.infer<typeof ResultStandardizedCoefficientsSchema>

export const ResultSchema = z
  .object({
    'calls"': ResultCallsSchema.exactOptional(),
    data_count: z
      .int()
      .meta({ description: 'number of data rows processed', examples: [9500] })
      .exactOptional(),
    dates_converted_to: z
      .string()
      .meta({ description: 'either month or week', examples: ['week'] })
      .exactOptional(),
    footer: z
      .string()
      .meta({ description: 'text for pdf footer', examples: ['acme products ltd'] })
      .exactOptional(),
    header: z
      .string()
      .meta({ description: 'text for pdf header', examples: ['sales regression analysis'] })
      .exactOptional(),
    number_observations: z
      .int()
      .meta({ description: 'number of data rows used for analysis', examples: [9000] })
      .exactOptional(),
    number_tests: z
      .int()
      .meta({ description: 'number of data rows used to test model accuracy', examples: [500] })
      .exactOptional(),
    outcome_variable: z
      .string()
      .meta({
        description: 'the name of the variable processed as the outcome',
        examples: ['sales'],
      })
      .exactOptional(),
    paid: z
      .string()
      .meta({ description: 'yes if paid subscriber, otherwise no', examples: ['true'] })
      .exactOptional(),
    pdf: z
      .string()
      .meta({
        description: 'url of pdf summary',
        examples: ['https://scideas.net/services/regression/api/pdf/abc123-1641901999.9268.pdf'],
      })
      .exactOptional(),
    prediction_mean_accuracy: z
      .int()
      .meta({ description: 'percentage accuracy of model created', examples: [106] })
      .exactOptional(),
    standardized_coefficients: z
      .array(ResultStandardizedCoefficientsSchema)
      .meta({
        examples: [
          [
            { coefficient: 0, variable: 'state' },
            { coefficient: 2, variable: 'discount' },
          ],
        ],
      })
      .exactOptional(),
    summary: z
      .array(
        z.object({}).meta({ description: 'array of text summaries, one per contributing varible' }),
      )
      .meta({
        examples: [
          [
            'state has a negligible (0) influence.',
            'discount has a small (2) influence. More discount makes sales higher',
          ],
        ],
      })
      .exactOptional(),
    tested_variables: z
      .array(z.string().meta({ description: 'array of variable names included in the analysis' }))
      .meta({ examples: [['state', 'date', 'discount']] })
      .exactOptional(),
  })
  .meta({ ref: 'result' })

export type Result = z.infer<typeof ResultSchema>

export const InlineResponse200Schema = z
  .xor([ResultSchema, ErrorSchema])
  .meta({ ref: 'inline_response_200' })

export type InlineResponse200 = z.infer<typeof InlineResponse200Schema>

export const RegressionApiBodySchema = z
  .object({
    convert_date_to: z
      .string()
      .meta({
        description: 'convert dates to either month (1-12) or week (1-52)',
        examples: ['month'],
      })
      .exactOptional(),
    data: z
      .array(
        z
          .object({})
          .meta({
            description:
              'array of comma separated variable strings, one element from each line of the csv file',
          }),
      )
      .meta({
        examples: [
          ['25,female,30.2,0,yes,southwest,33900.65', '19,female,20.6,0,no,southwest,1731.677'],
        ],
      }),
    ignore_variables: z
      .array(
        z.object({}).meta({ description: 'array of variable names to ignore when processing' }),
      )
      .meta({ examples: [['VAT', 'post code']] })
      .exactOptional(),
    key: z.string().meta({ description: 'api key', examples: ['abc123'] }),
    outcome_variable: z
      .string()
      .meta({ description: 'name of the desired outcome variable', examples: ['sales'] }),
  })
  .meta({ ref: 'regression_api_body' })

export type RegressionApiBody = z.infer<typeof RegressionApiBodySchema>
