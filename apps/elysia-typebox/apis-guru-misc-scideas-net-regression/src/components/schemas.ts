import { t } from 'elysia'

export const ErrorSchema = t.Object({
  error: t.Optional(t.String({ example: 'invalid key', description: 'an error description' })),
})

export const ResultCallsSchema = t.Object({
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'number of api calls allowed per month',
    }),
  ),
  limit_reached: t.Optional(
    t.Boolean({ example: false, description: 'true if monthly limit has been reached' }),
  ),
  this_month: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 47,
      description: 'number of api calls this month',
    }),
  ),
})

export const ResultStandardizedCoefficientsSchema = t.Object({
  coefficient: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'standardized regression coefficient for variable',
    }),
  ),
  variable: t.Optional(t.String({ description: 'name of variable' })),
})

export const ResultSchema = t.Object({
  'calls"': t.Optional(ResultCallsSchema),
  data_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 9500,
      description: 'number of data rows processed',
    }),
  ),
  dates_converted_to: t.Optional(
    t.String({ example: 'week', description: 'either month or week' }),
  ),
  footer: t.Optional(
    t.String({ example: 'acme products ltd', description: 'text for pdf footer' }),
  ),
  header: t.Optional(
    t.String({ example: 'sales regression analysis', description: 'text for pdf header' }),
  ),
  number_observations: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 9000,
      description: 'number of data rows used for analysis',
    }),
  ),
  number_tests: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'number of data rows used to test model accuracy',
    }),
  ),
  outcome_variable: t.Optional(
    t.String({
      example: 'sales',
      description: 'the name of the variable processed as the outcome',
    }),
  ),
  paid: t.Optional(
    t.String({ example: 'true', description: 'yes if paid subscriber, otherwise no' }),
  ),
  pdf: t.Optional(
    t.String({
      example: 'https://scideas.net/services/regression/api/pdf/abc123-1641901999.9268.pdf',
      description: 'url of pdf summary',
    }),
  ),
  prediction_mean_accuracy: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 106,
      description: 'percentage accuracy of model created',
    }),
  ),
  standardized_coefficients: t.Optional(
    t.Array(ResultStandardizedCoefficientsSchema, {
      example: [
        { coefficient: 0, variable: 'state' },
        { coefficient: 2, variable: 'discount' },
      ],
    }),
  ),
  summary: t.Optional(
    t.Array(
      t.Object({}, { description: 'array of text summaries, one per contributing varible' }),
      {
        example: [
          'state has a negligible (0) influence.',
          'discount has a small (2) influence. More discount makes sales higher',
        ],
      },
    ),
  ),
  tested_variables: t.Optional(
    t.Array(t.String({ description: 'array of variable names included in the analysis' }), {
      example: ['state', 'date', 'discount'],
    }),
  ),
})

export const InlineResponse200Schema = t.Union([ResultSchema, ErrorSchema])

export const RegressionApiBodySchema = t.Object({
  convert_date_to: t.Optional(
    t.String({
      example: 'month',
      description: 'convert dates to either month (1-12) or week (1-52)',
    }),
  ),
  data: t.Array(
    t.Object(
      {},
      {
        description:
          'array of comma separated variable strings, one element from each line of the csv file',
      },
    ),
    {
      example: [
        '25,female,30.2,0,yes,southwest,33900.65',
        '19,female,20.6,0,no,southwest,1731.677',
      ],
    },
  ),
  ignore_variables: t.Optional(
    t.Array(t.Object({}, { description: 'array of variable names to ignore when processing' }), {
      example: ['VAT', 'post code'],
    }),
  ),
  key: t.String({ example: 'abc123', description: 'api key' }),
  outcome_variable: t.String({
    example: 'sales',
    description: 'name of the desired outcome variable',
  }),
})
