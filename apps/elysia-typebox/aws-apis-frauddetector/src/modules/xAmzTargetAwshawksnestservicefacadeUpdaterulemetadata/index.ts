import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RuleSchema,
  ThrottlingExceptionSchema,
  UpdateRuleMetadataRequestSchema,
  UpdateRuleMetadataResultSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdaterulemetadataModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdaterulemetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rule: RuleSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateRuleMetadataRequest: UpdateRuleMetadataRequestSchema,
    UpdateRuleMetadataResult: UpdateRuleMetadataResultSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    Identifier: IdentifierSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUpdaterulemetadataModel.UpdateRuleMetadataHeaders,
    body: 'UpdateRuleMetadataRequest',
    response: {
      200: 'UpdateRuleMetadataResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: "Updates a rule's metadata. The description attribute can be updated.",
      operationId: 'UpdateRuleMetadata',
    },
  })
