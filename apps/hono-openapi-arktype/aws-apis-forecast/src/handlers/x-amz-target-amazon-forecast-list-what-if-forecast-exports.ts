import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListWhatIfForecastExportsResponseSchema,
  ListWhatIfForecastExportsRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastListWhatIfForecastExportsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
  describeRoute({
    operationId: 'ListWhatIfForecastExports',
    description:
      'Returns a list of what-if forecast exports created using the <a>CreateWhatIfForecastExport</a> operation. For each what-if forecast export, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the what-if forecast export ARN with the <a>DescribeWhatIfForecastExport</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListWhatIfForecastExportsResponseSchema) },
        },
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
      'x-amz-target': "'AmazonForecast.ListWhatIfForecastExports'",
    }),
  ),
  validator('json', ListWhatIfForecastExportsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
