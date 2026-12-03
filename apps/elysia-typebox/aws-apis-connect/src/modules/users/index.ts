import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  AfterContactWorkTimeLimitSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  AgentUsernameSchema,
  AutoAcceptSchema,
  CreateUserResponseSchema,
  DescribeUserResponseSchema,
  DirectoryUserIdSchema,
  DismissUserContactResponseSchema,
  DuplicateResourceExceptionSchema,
  EmailSchema,
  HierarchyGroupIdSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  PhoneNumberSchema,
  PhoneTypeSchema,
  PutUserStatusResponseSchema,
  ResourceNotFoundExceptionSchema,
  RoutingProfileIdSchema,
  SecurityProfileIdSchema,
  SecurityProfileIdsSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UserSchema,
  UserIdSchema,
  UserIdentityInfoSchema,
  UserPhoneConfigSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AfterContactWorkTimeLimit: AfterContactWorkTimeLimitSchema,
    AgentFirstName: AgentFirstNameSchema,
    AgentLastName: AgentLastNameSchema,
    AgentUsername: AgentUsernameSchema,
    AutoAccept: AutoAcceptSchema,
    CreateUserResponse: CreateUserResponseSchema,
    DescribeUserResponse: DescribeUserResponseSchema,
    DirectoryUserId: DirectoryUserIdSchema,
    DismissUserContactResponse: DismissUserContactResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    Email: EmailSchema,
    HierarchyGroupId: HierarchyGroupIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneType: PhoneTypeSchema,
    PutUserStatusResponse: PutUserStatusResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoutingProfileId: RoutingProfileIdSchema,
    SecurityProfileId: SecurityProfileIdSchema,
    SecurityProfileIds: SecurityProfileIdsSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    User: UserSchema,
    UserId: UserIdSchema,
    UserIdentityInfo: UserIdentityInfoSchema,
    UserPhoneConfig: UserPhoneConfigSchema,
  })
  .put('/users/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.CreateUserParams,
    headers: UsersModel.CreateUserHeaders,
    body: UsersModel.CreateUserBody,
    response: {
      200: 'CreateUserResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'LimitExceededException',
      483: 'DuplicateResourceException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a user account for the specified Amazon Connect instance.</p> <p>For information about how to create user accounts using the Amazon Connect console, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/user-management.html">Add Users</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'CreateUser',
    },
  })
  .get('/users/:InstanceId/:UserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DescribeUserParams,
    headers: UsersModel.DescribeUserHeaders,
    response: {
      200: 'DescribeUserResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Describes the specified user account. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID in the Amazon Connect console</a> (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the users and note the IDs provided in the output.',
      operationId: 'DescribeUser',
    },
  })
  .delete('/users/:InstanceId/:UserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserParams,
    headers: UsersModel.DeleteUserHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a user account from the specified Amazon Connect instance.</p> <p>For information about what happens to a user\'s data when their account is deleted, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/delete-users.html">Delete Users from Your Amazon Connect Instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'DeleteUser',
    },
  })
  .post('/users/:InstanceId/:UserId/contact', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DismissUserContactParams,
    headers: UsersModel.DismissUserContactHeaders,
    body: UsersModel.DismissUserContactBody,
    response: {
      200: 'DismissUserContactResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Dismisses contacts from an agent’s CCP and returns the agent to an available state, which allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in a <code>MISSED</code>, <code>ERROR</code>, <code>ENDED</code>, or <code>REJECTED</code> state in the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">Agent Event Stream</a>.',
      operationId: 'DismissUserContact',
    },
  })
  .put('/users/:InstanceId/:UserId/status', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PutUserStatusParams,
    headers: UsersModel.PutUserStatusHeaders,
    body: UsersModel.PutUserStatusBody,
    response: {
      200: 'PutUserStatusResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Changes the current status of a user or agent in Amazon Connect. If the agent is currently handling a contact, this sets the agent\'s next status.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/metrics-agent-status.html">Agent status</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-next-status.html">Set your next status</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'PutUserStatus',
    },
  })
  .post('/users/:InstanceId/:UserId/hierarchy', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserHierarchyParams,
    headers: UsersModel.UpdateUserHierarchyHeaders,
    body: UsersModel.UpdateUserHierarchyBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Assigns the specified hierarchy group to the specified user.',
      operationId: 'UpdateUserHierarchy',
    },
  })
  .post('/users/:InstanceId/:UserId/identity-info', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserIdentityInfoParams,
    headers: UsersModel.UpdateUserIdentityInfoHeaders,
    body: UsersModel.UpdateUserIdentityInfoBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the identity information for the specified user.</p> <important> <p>We strongly recommend limiting who has the ability to invoke <code>UpdateUserIdentityInfo</code>. Someone with that ability can change the login credentials of other users by changing their email address. This poses a security risk to your organization. They can change the email address of a user to the attacker\'s email address, and then reset the password through email. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-best-practices.html">Best Practices for Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p> </important>',
      operationId: 'UpdateUserIdentityInfo',
    },
  })
  .post('/users/:InstanceId/:UserId/phone-config', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserPhoneConfigParams,
    headers: UsersModel.UpdateUserPhoneConfigHeaders,
    body: UsersModel.UpdateUserPhoneConfigBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Updates the phone configuration settings for the specified user.',
      operationId: 'UpdateUserPhoneConfig',
    },
  })
  .post('/users/:InstanceId/:UserId/routing-profile', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserRoutingProfileParams,
    headers: UsersModel.UpdateUserRoutingProfileHeaders,
    body: UsersModel.UpdateUserRoutingProfileBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Assigns the specified routing profile to the specified user.',
      operationId: 'UpdateUserRoutingProfile',
    },
  })
  .post('/users/:InstanceId/:UserId/security-profiles', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserSecurityProfilesParams,
    headers: UsersModel.UpdateUserSecurityProfilesHeaders,
    body: UsersModel.UpdateUserSecurityProfilesBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Assigns the specified security profiles to the specified user.',
      operationId: 'UpdateUserSecurityProfiles',
    },
  })
