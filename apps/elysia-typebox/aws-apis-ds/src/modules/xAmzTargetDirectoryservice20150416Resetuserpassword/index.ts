import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CustomerUserNameSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidPasswordExceptionSchema,
  ResetUserPasswordRequestSchema,
  ResetUserPasswordResultSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  UserDoesNotExistExceptionSchema,
  UserPasswordSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416ResetuserpasswordModel } from './model'

export const xAmzTargetDirectoryservice20150416Resetuserpassword = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CustomerUserName: CustomerUserNameSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidPasswordException: InvalidPasswordExceptionSchema,
    ResetUserPasswordRequest: ResetUserPasswordRequestSchema,
    ResetUserPasswordResult: ResetUserPasswordResultSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UserDoesNotExistException: UserDoesNotExistExceptionSchema,
    UserPassword: UserPasswordSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.ResetUserPassword', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416ResetuserpasswordModel.ResetUserPasswordHeaders,
    body: 'ResetUserPasswordRequest',
    response: {
      200: 'ResetUserPasswordResult',
      480: 'DirectoryUnavailableException',
      481: 'UserDoesNotExistException',
      482: 'InvalidPasswordException',
      483: 'UnsupportedOperationException',
      484: 'EntityDoesNotExistException',
      485: 'ClientException',
      486: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Resets the password for any user in your Managed Microsoft AD or Simple AD directory.</p> <p>You can reset the password for any user in your directory with the following exceptions:</p> <ul> <li> <p>For Simple AD, you cannot reset the password for any user that is a member of either the <b>Domain Admins</b> or <b>Enterprise Admins</b> group except for the administrator user.</p> </li> <li> <p>For Managed Microsoft AD, you can only reset the password for a user that is in an OU based off of the NetBIOS name that you typed when you created your directory. For example, you cannot reset the password for a user in the <b>Amazon Web Services Reserved</b> OU. For more information about the OU structure for an Managed Microsoft AD directory, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_getting_started_what_gets_created.html">What Gets Created</a> in the <i>Directory Service Administration Guide</i>.</p> </li> </ul>',
      operationId: 'ResetUserPassword',
    },
  })
