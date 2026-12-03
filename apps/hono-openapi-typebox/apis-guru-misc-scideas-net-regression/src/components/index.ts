import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'an error description', examples: ['invalid key'] }),
    ),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ResultCallsSchema = Type.Object(
  {
    limit: Type.Optional(
      Type.Integer({ description: 'number of api calls allowed per month', examples: [100] }),
    ),
    limit_reached: Type.Optional(
      Type.Boolean({ description: 'true if monthly limit has been reached', examples: [false] }),
    ),
    this_month: Type.Optional(
      Type.Integer({ description: 'number of api calls this month', examples: [47] }),
    ),
  },
  { ref: 'result_calls' },
)

export type ResultCalls = Static<typeof ResultCallsSchema>

export const ResultStandardizedCoefficientsSchema = Type.Object(
  {
    coefficient: Type.Optional(
      Type.Integer({ description: 'standardized regression coefficient for variable' }),
    ),
    variable: Type.Optional(Type.String({ description: 'name of variable' })),
  },
  { ref: 'result_standardized_coefficients' },
)

export type ResultStandardizedCoefficients = Static<typeof ResultStandardizedCoefficientsSchema>

export const ResultSchema = Type.Object(
  {
    'calls"': Type.Optional(ResultCallsSchema),
    data_count: Type.Optional(
      Type.Integer({ description: 'number of data rows processed', examples: [9500] }),
    ),
    dates_converted_to: Type.Optional(
      Type.String({ description: 'either month or week', examples: ['week'] }),
    ),
    footer: Type.Optional(
      Type.String({ description: 'text for pdf footer', examples: ['acme products ltd'] }),
    ),
    header: Type.Optional(
      Type.String({ description: 'text for pdf header', examples: ['sales regression analysis'] }),
    ),
    number_observations: Type.Optional(
      Type.Integer({ description: 'number of data rows used for analysis', examples: [9000] }),
    ),
    number_tests: Type.Optional(
      Type.Integer({
        description: 'number of data rows used to test model accuracy',
        examples: [500],
      }),
    ),
    outcome_variable: Type.Optional(
      Type.String({
        description: 'the name of the variable processed as the outcome',
        examples: ['sales'],
      }),
    ),
    paid: Type.Optional(
      Type.String({ description: 'yes if paid subscriber, otherwise no', examples: ['true'] }),
    ),
    pdf: Type.Optional(
      Type.String({
        description: 'url of pdf summary',
        examples: ['https://scideas.net/services/regression/api/pdf/abc123-1641901999.9268.pdf'],
      }),
    ),
    prediction_mean_accuracy: Type.Optional(
      Type.Integer({ description: 'percentage accuracy of model created', examples: [106] }),
    ),
    standardized_coefficients: Type.Optional(
      Type.Array(ResultStandardizedCoefficientsSchema, {
        examples: [
          [
            { coefficient: 0, variable: 'state' },
            { coefficient: 2, variable: 'discount' },
          ],
        ],
      }),
    ),
    summary: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'array of text summaries, one per contributing varible' }),
        {
          examples: [
            [
              'state has a negligible (0) influence.',
              'discount has a small (2) influence. More discount makes sales higher',
            ],
          ],
        },
      ),
    ),
    tested_variables: Type.Optional(
      Type.Array(Type.String({ description: 'array of variable names included in the analysis' }), {
        examples: [['state', 'date', 'discount']],
      }),
    ),
  },
  { ref: 'result' },
)

export type Result = Static<typeof ResultSchema>

export const InlineResponse200Schema = Type.Union([ResultSchema, ErrorSchema], {
  ref: 'inline_response_200',
})

export type InlineResponse200 = Static<typeof InlineResponse200Schema>

export const RegressionApiBodySchema = Type.Object(
  {
    convert_date_to: Type.Optional(
      Type.String({
        description: 'convert dates to either month (1-12) or week (1-52)',
        examples: ['month'],
      }),
    ),
    data: Type.Array(
      Type.Object(
        {},
        {
          description:
            'array of comma separated variable strings, one element from each line of the csv file',
        },
      ),
      {
        examples: [
          ['25,female,30.2,0,yes,southwest,33900.65', '19,female,20.6,0,no,southwest,1731.677'],
        ],
      },
    ),
    ignore_variables: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'array of variable names to ignore when processing' }),
        { examples: [['VAT', 'post code']] },
      ),
    ),
    key: Type.String({ description: 'api key', examples: ['abc123'] }),
    outcome_variable: Type.String({
      description: 'name of the desired outcome variable',
      examples: ['sales'],
    }),
  },
  { ref: 'regression_api_body' },
)

export type RegressionApiBody = Static<typeof RegressionApiBodySchema>
