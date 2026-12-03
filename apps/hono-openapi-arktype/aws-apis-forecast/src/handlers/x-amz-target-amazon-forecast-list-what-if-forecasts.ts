import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListWhatIfForecastsResponseSchema,
  ListWhatIfForecastsRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastListWhatIfForecastsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
  describeRoute({
    operationId: 'ListWhatIfForecasts',
    description:
      'Returns a list of what-if forecasts created using the <a>CreateWhatIfForecast</a> operation. For each what-if forecast, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast ARN with the <a>DescribeWhatIfForecast</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWhatIfForecastsResponseSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListWhatIfForecasts'",
    }),
  ),
  validator('json', ListWhatIfForecastsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
