import { Elysia, t } from 'elysia'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { LogoutXAmzSsoBearerTokenModel } from './model'

export const logoutXAmzSsoBearerToken = new Elysia()
  .model({
    InvalidRequestException: InvalidRequestExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/logout#x-amz-sso_bearer_token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LogoutXAmzSsoBearerTokenModel.LogoutHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'UnauthorizedException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the locally stored SSO tokens from the client-side cache and sends an API call to the IAM Identity Center service to invalidate the corresponding server-side IAM Identity Center sign in session.</p> <note> <p>If a user uses IAM Identity Center to access the AWS CLI, the user’s IAM Identity Center sign in session is used to obtain an IAM session, as specified in the corresponding IAM Identity Center permission set. More specifically, IAM Identity Center assumes an IAM role in the target account on behalf of the user, and the corresponding temporary AWS credentials are returned to the client.</p> <p>After user logout, any existing IAM role sessions that were created by using IAM Identity Center permission sets continue based on the duration configured in the permission set. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/authconcept.html">User authentications</a> in the <i>IAM Identity Center User Guide</i>.</p> </note>',
      operationId: 'Logout',
    },
  })
