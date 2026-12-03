import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  SearchEntitiesResponseSchema,
  SearchEntitiesRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
  describeRoute({
    deprecated: true,
    operationId: 'SearchEntities',
    description:
      "Searches for entities of the specified type. You can search for entities in your namespace and the public namespace that you're tracking.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SearchEntitiesResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': "'IotThingsGraphFrontEndService.SearchEntities'",
    }),
  ),
  validator('json', SearchEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
