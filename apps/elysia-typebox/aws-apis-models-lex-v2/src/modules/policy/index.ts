import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ConditionKeyValueMapSchema,
  ConditionValueSchema,
  ConflictExceptionSchema,
  CreateResourcePolicyResponseSchema,
  CreateResourcePolicyStatementResponseSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyStatementResponseSchema,
  DescribeResourcePolicyResponseSchema,
  InternalServerExceptionSchema,
  OperationSchema,
  PolicySchema,
  PreconditionFailedExceptionSchema,
  PrincipalSchema,
  PrincipalArnSchema,
  ResourceNotFoundExceptionSchema,
  RevisionIdSchema,
  ServicePrincipalSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateResourcePolicyResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PolicyModel } from './model'

export const policy = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ConditionKeyValueMap: ConditionKeyValueMapSchema,
    ConditionValue: ConditionValueSchema,
    ConflictException: ConflictExceptionSchema,
    CreateResourcePolicyResponse: CreateResourcePolicyResponseSchema,
    CreateResourcePolicyStatementResponse: CreateResourcePolicyStatementResponseSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    DeleteResourcePolicyStatementResponse: DeleteResourcePolicyStatementResponseSchema,
    DescribeResourcePolicyResponse: DescribeResourcePolicyResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    Operation: OperationSchema,
    Policy: PolicySchema,
    PreconditionFailedException: PreconditionFailedExceptionSchema,
    Principal: PrincipalSchema,
    PrincipalArn: PrincipalArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RevisionId: RevisionIdSchema,
    ServicePrincipal: ServicePrincipalSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateResourcePolicyResponse: UpdateResourcePolicyResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/policy/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PolicyModel.DescribeResourcePolicyParams,
    headers: PolicyModel.DescribeResourcePolicyHeaders,
    response: {
      200: 'DescribeResourcePolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Gets the resource policy and policy revision for a bot or bot alias.',
      operationId: 'DescribeResourcePolicy',
    },
  })
  .put('/policy/:resourceArn', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PolicyModel.UpdateResourcePolicyParams,
    query: PolicyModel.UpdateResourcePolicyQuery,
    headers: PolicyModel.UpdateResourcePolicyHeaders,
    body: PolicyModel.UpdateResourcePolicyBody,
    response: {
      200: 'UpdateResourcePolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'ServiceQuotaExceededException',
      482: 'PreconditionFailedException',
      483: 'ValidationException',
      484: 'InternalServerException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Replaces the existing resource policy for a bot or bot alias with a new one. If the policy doesn't exist, Amazon Lex returns an exception.",
      operationId: 'UpdateResourcePolicy',
    },
  })
  .post('/policy/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PolicyModel.CreateResourcePolicyParams,
    headers: PolicyModel.CreateResourcePolicyHeaders,
    body: PolicyModel.CreateResourcePolicyBody,
    response: {
      200: 'CreateResourcePolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'ServiceQuotaExceededException',
      482: 'PreconditionFailedException',
      483: 'ValidationException',
      484: 'InternalServerException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Creates a new resource policy with the specified policy statements.',
      operationId: 'CreateResourcePolicy',
    },
  })
  .delete('/policy/:resourceArn', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PolicyModel.DeleteResourcePolicyParams,
    query: PolicyModel.DeleteResourcePolicyQuery,
    headers: PolicyModel.DeleteResourcePolicyHeaders,
    response: {
      204: 'DeleteResourcePolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'PreconditionFailedException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Removes an existing policy from a bot or bot alias. If the resource doesn't have a policy attached, Amazon Lex returns an exception.",
      operationId: 'DeleteResourcePolicy',
    },
  })
  .post('/policy/:resourceArn/statements', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PolicyModel.CreateResourcePolicyStatementParams,
    query: PolicyModel.CreateResourcePolicyStatementQuery,
    headers: PolicyModel.CreateResourcePolicyStatementHeaders,
    body: PolicyModel.CreateResourcePolicyStatementBody,
    response: {
      200: 'CreateResourcePolicyStatementResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'ServiceQuotaExceededException',
      483: 'PreconditionFailedException',
      484: 'ValidationException',
      485: 'InternalServerException',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "<p>Adds a new resource policy statement to a bot or bot alias. If a resource policy exists, the statement is added to the current resource policy. If a policy doesn't exist, a new policy is created.</p> <p>You can't create a resource policy statement that allows cross-account access.</p>",
      operationId: 'CreateResourcePolicyStatement',
    },
  })
  .delete('/policy/:resourceArn/statements/:statementId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PolicyModel.DeleteResourcePolicyStatementParams,
    query: PolicyModel.DeleteResourcePolicyStatementQuery,
    headers: PolicyModel.DeleteResourcePolicyStatementHeaders,
    response: {
      204: 'DeleteResourcePolicyStatementResponse',
      480: 'ResourceNotFoundException',
      481: 'PreconditionFailedException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Deletes a policy statement from a resource policy. If you delete the last statement from a policy, the policy is deleted. If you specify a statement ID that doesn't exist in the policy, or if the bot or bot alias doesn't have a policy attached, Amazon Lex returns an exception.",
      operationId: 'DeleteResourcePolicyStatement',
    },
  })
