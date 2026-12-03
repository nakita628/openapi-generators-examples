import { Schema } from 'effect'

export const ErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'an error description',
      jsonSchemaExamples: ['invalid key'],
    }),
  ),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ResultCallsSchema = Schema.Struct({
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of api calls allowed per month',
      jsonSchemaExamples: [100],
    }),
  ),
  limit_reached: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'true if monthly limit has been reached',
      jsonSchemaExamples: [false],
    }),
  ),
  this_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of api calls this month',
      jsonSchemaExamples: [47],
    }),
  ),
}).annotate({ identifier: 'result_calls' })

export type ResultCalls = Schema.Schema.Type<typeof ResultCallsSchema>

export const ResultStandardizedCoefficientsSchema = Schema.Struct({
  coefficient: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'standardized regression coefficient for variable',
    }),
  ),
  variable: Schema.optionalKey(Schema.String.annotate({ description: 'name of variable' })),
}).annotate({ identifier: 'result_standardized_coefficients' })

export type ResultStandardizedCoefficients = Schema.Schema.Type<
  typeof ResultStandardizedCoefficientsSchema
>

export const ResultSchema = Schema.Struct({
  'calls"': Schema.optionalKey(ResultCallsSchema),
  data_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of data rows processed',
      jsonSchemaExamples: [9500],
    }),
  ),
  dates_converted_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'either month or week', jsonSchemaExamples: ['week'] }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'text for pdf footer',
      jsonSchemaExamples: ['acme products ltd'],
    }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({
      description: 'text for pdf header',
      jsonSchemaExamples: ['sales regression analysis'],
    }),
  ),
  number_observations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of data rows used for analysis',
      jsonSchemaExamples: [9000],
    }),
  ),
  number_tests: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of data rows used to test model accuracy',
      jsonSchemaExamples: [500],
    }),
  ),
  outcome_variable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the name of the variable processed as the outcome',
      jsonSchemaExamples: ['sales'],
    }),
  ),
  paid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'yes if paid subscriber, otherwise no',
      jsonSchemaExamples: ['true'],
    }),
  ),
  pdf: Schema.optionalKey(
    Schema.String.annotate({
      description: 'url of pdf summary',
      jsonSchemaExamples: [
        'https://scideas.net/services/regression/api/pdf/abc123-1641901999.9268.pdf',
      ],
    }),
  ),
  prediction_mean_accuracy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'percentage accuracy of model created',
      jsonSchemaExamples: [106],
    }),
  ),
  standardized_coefficients: Schema.optionalKey(
    Schema.Array(ResultStandardizedCoefficientsSchema).annotate({
      jsonSchemaExamples: [
        [
          { coefficient: 0, variable: 'state' },
          { coefficient: 2, variable: 'discount' },
        ],
      ],
    }),
  ),
  summary: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'array of text summaries, one per contributing varible',
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          'state has a negligible (0) influence.',
          'discount has a small (2) influence. More discount makes sales higher',
        ],
      ],
    }),
  ),
  tested_variables: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'array of variable names included in the analysis' }),
    ).annotate({ jsonSchemaExamples: [['state', 'date', 'discount']] }),
  ),
}).annotate({ identifier: 'result' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const InlineResponse200Schema = Schema.Union([ResultSchema, ErrorSchema]).annotate({
  identifier: 'inline_response_200',
})

export type InlineResponse200 = Schema.Schema.Type<typeof InlineResponse200Schema>

export const RegressionApiBodySchema = Schema.Struct({
  convert_date_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'convert dates to either month (1-12) or week (1-52)',
      jsonSchemaExamples: ['month'],
    }),
  ),
  data: Schema.Array(
    Schema.Struct({}).annotate({
      description:
        'array of comma separated variable strings, one element from each line of the csv file',
    }),
  ).annotate({
    jsonSchemaExamples: [
      ['25,female,30.2,0,yes,southwest,33900.65', '19,female,20.6,0,no,southwest,1731.677'],
    ],
  }),
  ignore_variables: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'array of variable names to ignore when processing',
      }),
    ).annotate({ jsonSchemaExamples: [['VAT', 'post code']] }),
  ),
  key: Schema.String.annotate({ description: 'api key', jsonSchemaExamples: ['abc123'] }),
  outcome_variable: Schema.String.annotate({
    description: 'name of the desired outcome variable',
    jsonSchemaExamples: ['sales'],
  }),
}).annotate({ identifier: 'regression_api_body' })

export type RegressionApiBody = Schema.Schema.Type<typeof RegressionApiBodySchema>
