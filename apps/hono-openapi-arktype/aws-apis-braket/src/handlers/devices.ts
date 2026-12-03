import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServiceExceptionSchema,
  ValidationExceptionSchema,
  SearchDevicesResponseSchema,
  SearchDevicesFilterSchema,
} from '../components'

export const devicesHandler = new Hono().post(
  '/devices',
  describeRoute({
    operationId: 'SearchDevices',
    description: 'Searches for devices using the specified filters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchDevicesResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      filters: type(type(SearchDevicesFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The filter values to use to search for a device.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return in the response.',
      ),
      'nextToken?': type('string').describe(
        'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
