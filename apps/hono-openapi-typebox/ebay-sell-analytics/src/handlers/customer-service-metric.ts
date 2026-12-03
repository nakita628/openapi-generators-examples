import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetCustomerServiceMetricResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  describeRoute({
    description:
      "Use this method to retrieve a seller's performance and rating for the customer service metric. Control the response from the getCustomerServiceMetric method using the following path and query parameters: customer_service_metric_type controls the type of customer service transactions evaluated for the metric rating. evaluation_type controls the period you want to review. evaluation_marketplace_id specifies the target marketplace for the evaluation. Currently, metric data is returned for only peer benchmarking. For more detail on the workings of peer benchmarking, see Service metrics policy.",
    operationId: 'getCustomerServiceMetric',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetCustomerServiceMetricResponseSchema)),
          },
        },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '54400': {
              category: 'REQUEST',
              description:
                'The specified customer service metric type is not a valid type. Valid metric types are ITEM_NOT_AS_DESCRIBED or ITEM_NOT_RECEIVED.',
              domain: 'API_ANALYTICS',
            },
            '54401': {
              category: 'REQUEST',
              description:
                'The specified marketplace ID is not a supported marketplace. For a complete list of the supported marketplace IDs, see the documentation.',
              domain: 'API_ANALYTICS',
            },
            '54402': {
              category: 'REQUEST',
              description:
                'The specified evaluation type is not a valid type. Valid evaluation types are CURRENT or PROJECTED.',
              domain: 'API_ANALYTICS',
            },
          },
        },
      },
      '404': { description: 'Resource not found. Invalid path parameters. ' },
      '409': {
        description: 'Conflict',
        'x-response-codes': {
          errors: {
            '54200': {
              category: 'BUSINESS',
              description:
                'The specified customer service metric is not available for the provided evaluation type and marketplace. Possible error causes are (1) Customer Service Metric values are not returned if the Seller does not have a valid transaction on the specified marketplace during the past 12 months or (2) sellers can retrieve CURRENT values only after they have been active on the specified marketplace for a complete benchmarking period.',
              domain: 'API_ANALYTICS',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '54000': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_ANALYTICS',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    tags: ['customer_service_metric'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ customer_service_metric_type: Type.String(), evaluation_type: Type.String() }),
    ),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ evaluation_marketplace_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
