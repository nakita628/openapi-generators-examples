import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidClusterStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  ListTagsResponseSchema,
  ListTagsRequestSchema,
  InvalidARNFaultSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3ListTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.ListTags',
  describeRoute({
    operationId: 'ListTags',
    description:
      'List all of the tags for a DAX cluster. You can call <code>ListTags</code> up to 10 times per second, per account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsResponseSchema) } },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: { 'application/json': { schema: resolver(ClusterNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidARNFault',
        content: { 'application/json': { schema: resolver(InvalidARNFaultSchema) } },
      },
      '482': {
        description: 'InvalidClusterStateFault',
        content: { 'application/json': { schema: resolver(InvalidClusterStateFaultSchema) } },
      },
      '483': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '484': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '485': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': "'AmazonDAXV3.ListTags'",
    }),
  ),
  validator('json', ListTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
