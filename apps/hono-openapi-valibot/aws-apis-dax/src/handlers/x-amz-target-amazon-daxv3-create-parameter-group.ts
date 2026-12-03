import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterGroupStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  CreateParameterGroupResponseSchema,
  CreateParameterGroupRequestSchema,
  ParameterGroupQuotaExceededFaultSchema,
  ParameterGroupAlreadyExistsFaultSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3CreateParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
  describeRoute({
    operationId: 'CreateParameterGroup',
    description:
      'Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateParameterGroupResponseSchema) } },
      },
      '480': {
        description: 'ParameterGroupQuotaExceededFault',
        content: {
          'application/json': { schema: resolver(ParameterGroupQuotaExceededFaultSchema) },
        },
      },
      '481': {
        description: 'ParameterGroupAlreadyExistsFault',
        content: {
          'application/json': { schema: resolver(ParameterGroupAlreadyExistsFaultSchema) },
        },
      },
      '482': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': { schema: resolver(InvalidParameterGroupStateFaultSchema) },
        },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDAXV3.CreateParameterGroup'),
    }),
  ),
  validator('json', CreateParameterGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
