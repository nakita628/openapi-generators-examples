import { Elysia } from 'elysia'
import {
  ArnSchema,
  AuthorizationResultSchema,
  ConcurrentModificationExceptionSchema,
  PutSkillAuthorizationRequestSchema,
  PutSkillAuthorizationResponseSchema,
  SkillIdSchema,
  UnauthorizedExceptionSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessPutskillauthorizationModel } from './model'

export const xAmzTargetAlexaforbusinessPutskillauthorization = new Elysia()
  .model({
    Arn: ArnSchema,
    AuthorizationResult: AuthorizationResultSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    PutSkillAuthorizationRequest: PutSkillAuthorizationRequestSchema,
    PutSkillAuthorizationResponse: PutSkillAuthorizationResponseSchema,
    SkillId: SkillIdSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessPutskillauthorizationModel.PutSkillAuthorizationHeaders,
    body: 'PutSkillAuthorizationRequest',
    response: {
      200: 'PutSkillAuthorizationResponse',
      480: 'UnauthorizedException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        "Links a user's account to a third-party skill provider. If this API operation is called by an assumed IAM role, the skill being linked must be a private skill. Also, the skill must be owned by the AWS account that assumed the IAM role.",
      operationId: 'PutSkillAuthorization',
    },
  })
