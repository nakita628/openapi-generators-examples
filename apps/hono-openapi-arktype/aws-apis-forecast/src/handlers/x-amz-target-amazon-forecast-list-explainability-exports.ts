import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListExplainabilityExportsResponseSchema,
  ListExplainabilityExportsRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastListExplainabilityExportsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
  describeRoute({
    operationId: 'ListExplainabilityExports',
    description:
      '<p>Returns a list of Explainability exports created using the <a>CreateExplainabilityExport</a> operation. This operation returns a summary for each Explainability export. You can filter the list using an array of <a>Filter</a> objects.</p> <p>To retrieve the complete set of properties for a particular Explainability export, use the ARN with the <a>DescribeExplainability</a> operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListExplainabilityExportsResponseSchema) },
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
      'x-amz-target': "'AmazonForecast.ListExplainabilityExports'",
    }),
  ),
  validator('json', ListExplainabilityExportsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
