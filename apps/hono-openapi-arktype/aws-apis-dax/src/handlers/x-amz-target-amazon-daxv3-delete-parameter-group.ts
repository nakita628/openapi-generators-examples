import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterGroupStateFaultSchema,
  ParameterGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  DeleteParameterGroupResponseSchema,
  DeleteParameterGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DeleteParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
  describeRoute({
    operationId: 'DeleteParameterGroup',
    description:
      'Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteParameterGroupResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': { schema: resolver(InvalidParameterGroupStateFaultSchema) },
        },
      },
      '481': {
        description: 'ParameterGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(ParameterGroupNotFoundFaultSchema) } },
      },
      '482': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': "'AmazonDAXV3.DeleteParameterGroup'",
    }),
  ),
  validator('json', DeleteParameterGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
