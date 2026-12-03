import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateDirectoryRequestSchema,
  CreateDirectoryResultSchema,
  DescriptionSchema,
  DirectoryIdSchema,
  DirectoryLimitExceededExceptionSchema,
  DirectoryNameSchema,
  DirectoryShortNameSchema,
  DirectorySizeSchema,
  DirectoryVpcSettingsSchema,
  InvalidParameterExceptionSchema,
  PasswordSchema,
  ServiceExceptionSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreatedirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Createdirectory = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateDirectoryRequest: CreateDirectoryRequestSchema,
    CreateDirectoryResult: CreateDirectoryResultSchema,
    Description: DescriptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryLimitExceededException: DirectoryLimitExceededExceptionSchema,
    DirectoryName: DirectoryNameSchema,
    DirectoryShortName: DirectoryShortNameSchema,
    DirectorySize: DirectorySizeSchema,
    DirectoryVpcSettings: DirectoryVpcSettingsSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Password: PasswordSchema,
    ServiceException: ServiceExceptionSchema,
    SubnetId: SubnetIdSchema,
    SubnetIds: SubnetIdsSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    VpcId: VpcIdSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.CreateDirectory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416CreatedirectoryModel.CreateDirectoryHeaders,
    body: 'CreateDirectoryRequest',
    response: {
      200: 'CreateDirectoryResult',
      480: 'DirectoryLimitExceededException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a Simple AD directory. For more information, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html">Simple Active Directory</a> in the <i>Directory Service Admin Guide</i>.</p> <p>Before you call <code>CreateDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>CreateDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      operationId: 'CreateDirectory',
    },
  })
