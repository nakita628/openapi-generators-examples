import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  FolderConfigurationSchema,
  FolderConfigurationsSchema,
  FolderNameSchema,
  GetDefaultRetentionPolicyRequestSchema,
  GetDefaultRetentionPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  RetentionActionSchema,
  RetentionPeriodSchema,
  ShortStringSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceGetdefaultretentionpolicyModel } from './model'

export const xAmzTargetWorkmailserviceGetdefaultretentionpolicy = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    FolderConfiguration: FolderConfigurationSchema,
    FolderConfigurations: FolderConfigurationsSchema,
    FolderName: FolderNameSchema,
    GetDefaultRetentionPolicyRequest: GetDefaultRetentionPolicyRequestSchema,
    GetDefaultRetentionPolicyResponse: GetDefaultRetentionPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    RetentionAction: RetentionActionSchema,
    RetentionPeriod: RetentionPeriodSchema,
    ShortString: ShortStringSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceGetdefaultretentionpolicyModel.GetDefaultRetentionPolicyHeaders,
    body: 'GetDefaultRetentionPolicyRequest',
    response: {
      200: 'GetDefaultRetentionPolicyResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets the default retention policy details for the specified organization.',
      operationId: 'GetDefaultRetentionPolicy',
    },
  })
