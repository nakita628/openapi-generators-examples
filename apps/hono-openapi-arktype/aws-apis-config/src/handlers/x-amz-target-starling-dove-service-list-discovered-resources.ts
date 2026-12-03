import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  NoAvailableConfigurationRecorderExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDiscoveredResourcesResponseSchema,
  ListDiscoveredResourcesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceListDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListDiscoveredResources',
  describeRoute({
    operationId: 'ListDiscoveredResources',
    description:
      '<p>Accepts a resource type and returns a list of resource identifiers for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. The results consist of resources that Config has discovered, including those that Config is not currently recording. You can narrow the results to include only resources that have specific resource IDs or a resource name.</p> <note> <p>You can specify either resource IDs or a resource name, but not both, in the same request.</p> </note> <p>The response is paginated. By default, Config lists 100 resource identifiers on each page. You can customize this number with the <code>limit</code> parameter. The response includes a <code>nextToken</code> string. To get the next page of results, run the request again and specify the string for the <code>nextToken</code> parameter.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListDiscoveredResourcesResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidLimitException',
        content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'NoAvailableConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoAvailableConfigurationRecorderExceptionSchema) },
        },
      },
    },
  }),
  validator('query', type({ 'limit?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.ListDiscoveredResources'",
    }),
  ),
  validator('json', ListDiscoveredResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
