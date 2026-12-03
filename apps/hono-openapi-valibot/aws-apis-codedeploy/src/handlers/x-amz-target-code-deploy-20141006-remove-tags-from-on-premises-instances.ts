import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  TagRequiredExceptionSchema,
  InvalidTagExceptionSchema,
  TagLimitExceededExceptionSchema,
  InstanceLimitExceededExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  RemoveTagsFromOnPremisesInstancesInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances',
  describeRoute({
    operationId: 'RemoveTagsFromOnPremisesInstances',
    description: 'Removes one or more tags from one or more on-premises instances.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InstanceNameRequiredException',
        content: { 'application/json': { schema: resolver(InstanceNameRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
      },
      '482': {
        description: 'TagRequiredException',
        content: { 'application/json': { schema: resolver(TagRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidTagException',
        content: { 'application/json': { schema: resolver(InvalidTagExceptionSchema) } },
      },
      '484': {
        description: 'TagLimitExceededException',
        content: { 'application/json': { schema: resolver(TagLimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'InstanceLimitExceededException',
        content: { 'application/json': { schema: resolver(InstanceLimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'InstanceNotRegisteredException',
        content: { 'application/json': { schema: resolver(InstanceNotRegisteredExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances'),
    }),
  ),
  validator('json', RemoveTagsFromOnPremisesInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
