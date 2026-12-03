import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListInputRoutingsResponseSchema,
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
} from '../components'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
  describeRoute({
    operationId: 'ListInputRoutings',
    description: ' Lists one or more input routings. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInputRoutingsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
    }),
  ),
  validator(
    'json',
    type({
      inputIdentifier: type({
        'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
          type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
        ),
        'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
          type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
        ),
      }).describe(' The identifer of the input. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
        ' The maximum number of results to be returned per request. ',
      ),
      'nextToken?': type('string').describe(
        ' The token that you can use to return the next set of results. ',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
