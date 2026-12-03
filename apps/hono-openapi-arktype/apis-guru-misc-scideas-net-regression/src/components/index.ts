import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({
  'error?': type('string').describe('an error description'),
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const ResultCallsSchema = type({
  'limit?': type('number.integer').describe('number of api calls allowed per month'),
  'limit_reached?': type('boolean').describe('true if monthly limit has been reached'),
  'this_month?': type('number.integer').describe('number of api calls this month'),
}).configure({ ref: 'result_calls' })

export type ResultCalls = typeof ResultCallsSchema.infer

export const ResultStandardizedCoefficientsSchema = type({
  'coefficient?': type('number.integer').describe(
    'standardized regression coefficient for variable',
  ),
  'variable?': type('string').describe('name of variable'),
}).configure({ ref: 'result_standardized_coefficients' })

export type ResultStandardizedCoefficients = typeof ResultStandardizedCoefficientsSchema.infer

export const ResultSchema = type({
  'calls"?': ResultCallsSchema,
  'data_count?': type('number.integer').describe('number of data rows processed'),
  'dates_converted_to?': type('string').describe('either month or week'),
  'footer?': type('string').describe('text for pdf footer'),
  'header?': type('string').describe('text for pdf header'),
  'number_observations?': type('number.integer').describe('number of data rows used for analysis'),
  'number_tests?': type('number.integer').describe(
    'number of data rows used to test model accuracy',
  ),
  'outcome_variable?': type('string').describe('the name of the variable processed as the outcome'),
  'paid?': type('string').describe('yes if paid subscriber, otherwise no'),
  'pdf?': type('string').describe('url of pdf summary'),
  'prediction_mean_accuracy?': type('number.integer').describe(
    'percentage accuracy of model created',
  ),
  'standardized_coefficients?': type(ResultStandardizedCoefficientsSchema).array(),
  'summary?': type(
    type({}).describe('array of text summaries, one per contributing varible'),
  ).array(),
  'tested_variables?': type(
    type('string').describe('array of variable names included in the analysis'),
  ).array(),
}).configure({ ref: 'result' })

export type Result = typeof ResultSchema.infer

export const InlineResponse200Schema = type(ResultSchema)
  .or(ErrorSchema)
  .configure({ ref: 'inline_response_200' })

export type InlineResponse200 = typeof InlineResponse200Schema.infer

export const RegressionApiBodySchema = type({
  'convert_date_to?': type('string').describe(
    'convert dates to either month (1-12) or week (1-52)',
  ),
  data: type(
    type({}).describe(
      'array of comma separated variable strings, one element from each line of the csv file',
    ),
  ).array(),
  'ignore_variables?': type(
    type({}).describe('array of variable names to ignore when processing'),
  ).array(),
  key: type('string').describe('api key'),
  outcome_variable: type('string').describe('name of the desired outcome variable'),
}).configure({ ref: 'regression_api_body' })

export type RegressionApiBody = typeof RegressionApiBodySchema.infer
