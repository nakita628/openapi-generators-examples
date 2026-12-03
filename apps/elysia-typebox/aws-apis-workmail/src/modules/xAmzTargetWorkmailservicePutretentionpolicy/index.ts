import { Elysia } from 'elysia'
import {
  FolderConfigurationSchema,
  FolderConfigurationsSchema,
  FolderNameSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PolicyDescriptionSchema,
  PutRetentionPolicyRequestSchema,
  PutRetentionPolicyResponseSchema,
  RetentionActionSchema,
  RetentionPeriodSchema,
  ShortStringSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailservicePutretentionpolicyModel } from './model'

export const xAmzTargetWorkmailservicePutretentionpolicy = new Elysia()
  .model({
    FolderConfiguration: FolderConfigurationSchema,
    FolderConfigurations: FolderConfigurationsSchema,
    FolderName: FolderNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    PolicyDescription: PolicyDescriptionSchema,
    PutRetentionPolicyRequest: PutRetentionPolicyRequestSchema,
    PutRetentionPolicyResponse: PutRetentionPolicyResponseSchema,
    RetentionAction: RetentionActionSchema,
    RetentionPeriod: RetentionPeriodSchema,
    ShortString: ShortStringSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.PutRetentionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailservicePutretentionpolicyModel.PutRetentionPolicyHeaders,
    body: 'PutRetentionPolicyRequest',
    response: {
      200: 'PutRetentionPolicyResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Puts a retention policy to the specified organization.',
      operationId: 'PutRetentionPolicy',
    },
  })
