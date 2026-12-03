import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessKeyIdStringSchema,
  AssumeDecoratedRoleWithSAMLResponseSchema,
  EntityNotFoundExceptionSchema,
  ExpirationTimestampSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  SecretAccessKeyStringSchema,
  SessionTokenStringSchema,
} from '../../components/schemas'
import { AssumedecoratedrolewithsamlModel } from './model'

export const assumedecoratedrolewithsaml = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessKeyIdString: AccessKeyIdStringSchema,
    AssumeDecoratedRoleWithSAMLResponse: AssumeDecoratedRoleWithSAMLResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExpirationTimestamp: ExpirationTimestampSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SecretAccessKeyString: SecretAccessKeyStringSchema,
    SessionTokenString: SessionTokenStringSchema,
  })
  .post('/AssumeDecoratedRoleWithSAML', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssumedecoratedrolewithsamlModel.AssumeDecoratedRoleWithSAMLHeaders,
    body: AssumedecoratedrolewithsamlModel.AssumeDecoratedRoleWithSAMLBody,
    response: {
      200: 'AssumeDecoratedRoleWithSAMLResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. </p> <p> This decorated role is expected to access data in Amazon S3 by getting temporary access from Lake Formation which is authorized via the virtual API <code>GetDataAccess</code>. Therefore, all SAML roles that can be assumed via <code>AssumeDecoratedRoleWithSAML</code> must at a minimum include <code>lakeformation:GetDataAccess</code> in their role policies. A typical IAM policy attached to such a role would look as follows: </p>',
      operationId: 'AssumeDecoratedRoleWithSAML',
    },
  })
