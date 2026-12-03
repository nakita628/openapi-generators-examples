import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountInfoSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  CreateAccountSubscriptionResponseSchema,
  DeleteAccountSubscriptionResponseSchema,
  DescribeAccountSubscriptionResponseSchema,
  EditionSchema,
  InternalFailureExceptionSchema,
  InvalidParameterValueExceptionSchema,
  PreconditionNotMetExceptionSchema,
  ResourceExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  SignupResponseSchema,
  StatusCodeSchema,
  StringSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountInfo: AccountInfoSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    CreateAccountSubscriptionResponse: CreateAccountSubscriptionResponseSchema,
    DeleteAccountSubscriptionResponse: DeleteAccountSubscriptionResponseSchema,
    DescribeAccountSubscriptionResponse: DescribeAccountSubscriptionResponseSchema,
    Edition: EditionSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    PreconditionNotMetException: PreconditionNotMetExceptionSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    SignupResponse: SignupResponseSchema,
    StatusCode: StatusCodeSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/account/:AwsAccountId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountModel.DescribeAccountSubscriptionParams,
    headers: AccountModel.DescribeAccountSubscriptionHeaders,
    response: {
      200: 'DescribeAccountSubscriptionResponse',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
      485: 'ResourceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        "Use the DescribeAccountSubscription operation to receive a description of an Amazon QuickSight account's subscription. A successful API call returns an <code>AccountInfo</code> object that includes an account's name, subscription status, authentication type, edition, and notification email address.",
      operationId: 'DescribeAccountSubscription',
    },
  })
  .post('/account/:AwsAccountId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.CreateAccountSubscriptionParams,
    headers: AccountModel.CreateAccountSubscriptionHeaders,
    body: AccountModel.CreateAccountSubscriptionBody,
    response: {
      200: 'CreateAccountSubscriptionResponse',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ResourceExistsException',
      485: 'PreconditionNotMetException',
      486: 'ConflictException',
      487: 'InternalFailureException',
      488: 'ResourceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon QuickSight account, or subscribes to Amazon QuickSight Q.</p> <p>The Amazon Web Services Region for the account is derived from what is configured in the CLI or SDK. This operation isn\'t supported in the US East (Ohio) Region, South America (Sao Paulo) Region, or Asia Pacific (Singapore) Region. </p> <p>Before you use this operation, make sure that you can connect to an existing Amazon Web Services account. If you don\'t have an Amazon Web Services account, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/setting-up-aws-sign-up.html">Sign up for Amazon Web Services</a> in the <i>Amazon QuickSight User Guide</i>. The person who signs up for Amazon QuickSight needs to have the correct Identity and Access Management (IAM) permissions. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/iam-policy-examples.html">IAM Policy Examples for Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>If your IAM policy includes both the <code>Subscribe</code> and <code>CreateAccountSubscription</code> actions, make sure that both actions are set to <code>Allow</code>. If either action is set to <code>Deny</code>, the <code>Deny</code> action prevails and your API call fails.</p> <p>You can\'t pass an existing IAM role to access other Amazon Web Services services using this API operation. To pass your existing IAM role to Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/security_iam_service-with-iam.html#security-create-iam-role">Passing IAM roles to Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>You can\'t set default resource access on the new account from the Amazon QuickSight API. Instead, add default resource access from the Amazon QuickSight console. For more information about setting default resource access to Amazon Web Services services, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scoping-policies-defaults.html">Setting default resource access to Amazon Web Services services</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      operationId: 'CreateAccountSubscription',
    },
  })
  .delete('/account/:AwsAccountId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountModel.DeleteAccountSubscriptionParams,
    headers: AccountModel.DeleteAccountSubscriptionHeaders,
    response: {
      200: 'DeleteAccountSubscriptionResponse',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'PreconditionNotMetException',
      485: 'InternalFailureException',
      486: 'ResourceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Use the <code>DeleteAccountSubscription</code> operation to delete an Amazon QuickSight account. This operation will result in an error message if you have configured your account termination protection settings to <code>True</code>. To change this setting and delete your account, call the <code>UpdateAccountSettings</code> API and set the value of the <code>TerminationProtectionEnabled</code> parameter to <code>False</code>, then make another call to the <code>DeleteAccountSubscription</code> API.',
      operationId: 'DeleteAccountSubscription',
    },
  })
