import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('an error description'),
        v.metadata({ examples: ['invalid key'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ResultCallsSchema = v.pipe(
  v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of api calls allowed per month'),
        v.metadata({ examples: [100] }),
      ),
      limit_reached: v.pipe(
        v.boolean(),
        v.description('true if monthly limit has been reached'),
        v.metadata({ examples: [false] }),
      ),
      this_month: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of api calls this month'),
        v.metadata({ examples: [47] }),
      ),
    }),
  ),
  v.metadata({ ref: 'result_calls' }),
)

export type ResultCalls = v.InferOutput<typeof ResultCallsSchema>

export const ResultStandardizedCoefficientsSchema = v.pipe(
  v.partial(
    v.object({
      coefficient: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('standardized regression coefficient for variable'),
      ),
      variable: v.pipe(v.string(), v.description('name of variable')),
    }),
  ),
  v.metadata({ ref: 'result_standardized_coefficients' }),
)

export type ResultStandardizedCoefficients = v.InferOutput<
  typeof ResultStandardizedCoefficientsSchema
>

export const ResultSchema = v.pipe(
  v.partial(
    v.object({
      'calls"': ResultCallsSchema,
      data_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of data rows processed'),
        v.metadata({ examples: [9500] }),
      ),
      dates_converted_to: v.pipe(
        v.string(),
        v.description('either month or week'),
        v.metadata({ examples: ['week'] }),
      ),
      footer: v.pipe(
        v.string(),
        v.description('text for pdf footer'),
        v.metadata({ examples: ['acme products ltd'] }),
      ),
      header: v.pipe(
        v.string(),
        v.description('text for pdf header'),
        v.metadata({ examples: ['sales regression analysis'] }),
      ),
      number_observations: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of data rows used for analysis'),
        v.metadata({ examples: [9000] }),
      ),
      number_tests: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of data rows used to test model accuracy'),
        v.metadata({ examples: [500] }),
      ),
      outcome_variable: v.pipe(
        v.string(),
        v.description('the name of the variable processed as the outcome'),
        v.metadata({ examples: ['sales'] }),
      ),
      paid: v.pipe(
        v.string(),
        v.description('yes if paid subscriber, otherwise no'),
        v.metadata({ examples: ['true'] }),
      ),
      pdf: v.pipe(
        v.string(),
        v.description('url of pdf summary'),
        v.metadata({
          examples: ['https://scideas.net/services/regression/api/pdf/abc123-1641901999.9268.pdf'],
        }),
      ),
      prediction_mean_accuracy: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('percentage accuracy of model created'),
        v.metadata({ examples: [106] }),
      ),
      standardized_coefficients: v.pipe(
        v.array(ResultStandardizedCoefficientsSchema),
        v.metadata({
          examples: [
            [
              { coefficient: 0, variable: 'state' },
              { coefficient: 2, variable: 'discount' },
            ],
          ],
        }),
      ),
      summary: v.pipe(
        v.array(
          v.pipe(
            v.object({}),
            v.description('array of text summaries, one per contributing varible'),
          ),
        ),
        v.metadata({
          examples: [
            [
              'state has a negligible (0) influence.',
              'discount has a small (2) influence. More discount makes sales higher',
            ],
          ],
        }),
      ),
      tested_variables: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('array of variable names included in the analysis')),
        ),
        v.metadata({ examples: [['state', 'date', 'discount']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const InlineResponse200Schema = v.pipe(
  v.union([ResultSchema, ErrorSchema]),
  v.metadata({ ref: 'inline_response_200' }),
)

export type InlineResponse200 = v.InferOutput<typeof InlineResponse200Schema>

export const RegressionApiBodySchema = v.pipe(
  v.object({
    convert_date_to: v.optional(
      v.pipe(
        v.string(),
        v.description('convert dates to either month (1-12) or week (1-52)'),
        v.metadata({ examples: ['month'] }),
      ),
    ),
    data: v.pipe(
      v.array(
        v.pipe(
          v.object({}),
          v.description(
            'array of comma separated variable strings, one element from each line of the csv file',
          ),
        ),
      ),
      v.metadata({
        examples: [
          ['25,female,30.2,0,yes,southwest,33900.65', '19,female,20.6,0,no,southwest,1731.677'],
        ],
      }),
    ),
    ignore_variables: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.object({}), v.description('array of variable names to ignore when processing')),
        ),
        v.metadata({ examples: [['VAT', 'post code']] }),
      ),
    ),
    key: v.pipe(v.string(), v.description('api key'), v.metadata({ examples: ['abc123'] })),
    outcome_variable: v.pipe(
      v.string(),
      v.description('name of the desired outcome variable'),
      v.metadata({ examples: ['sales'] }),
    ),
  }),
  v.metadata({ ref: 'regression_api_body' }),
)

export type RegressionApiBody = v.InferOutput<typeof RegressionApiBodySchema>
