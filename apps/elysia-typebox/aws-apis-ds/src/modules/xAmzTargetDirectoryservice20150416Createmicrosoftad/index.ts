import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateMicrosoftADRequestSchema,
  CreateMicrosoftADResultSchema,
  DescriptionSchema,
  DirectoryEditionSchema,
  DirectoryIdSchema,
  DirectoryLimitExceededExceptionSchema,
  DirectoryNameSchema,
  DirectoryShortNameSchema,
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
  UnsupportedOperationExceptionSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreatemicrosoftadModel } from './model'

export const xAmzTargetDirectoryservice20150416Createmicrosoftad = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateMicrosoftADRequest: CreateMicrosoftADRequestSchema,
    CreateMicrosoftADResult: CreateMicrosoftADResultSchema,
    Description: DescriptionSchema,
    DirectoryEdition: DirectoryEditionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryLimitExceededException: DirectoryLimitExceededExceptionSchema,
    DirectoryName: DirectoryNameSchema,
    DirectoryShortName: DirectoryShortNameSchema,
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
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    VpcId: VpcIdSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416CreatemicrosoftadModel.CreateMicrosoftADHeaders,
    body: 'CreateMicrosoftADRequest',
    response: {
      200: 'CreateMicrosoftADResult',
      480: 'DirectoryLimitExceededException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
      484: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html">Managed Microsoft AD</a> in the <i>Directory Service Admin Guide</i>.</p> <p>Before you call <i>CreateMicrosoftAD</i>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <i>CreateMicrosoftAD</i> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      operationId: 'CreateMicrosoftAD',
    },
  })
