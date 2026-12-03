import { Elysia } from 'elysia'
import {
  AccessControlConfigurationIdSchema,
  AccessControlConfigurationNameSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  DescriptionSchema,
  HierarchicalPrincipalSchema,
  HierarchicalPrincipalListSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  PrincipalSchema,
  PrincipalListSchema,
  PrincipalNameSchema,
  PrincipalTypeSchema,
  ReadAccessTypeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateAccessControlConfigurationRequestSchema,
  UpdateAccessControlConfigurationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUpdateaccesscontrolconfigurationModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUpdateaccesscontrolconfiguration = new Elysia()
  .model({
    AccessControlConfigurationId: AccessControlConfigurationIdSchema,
    AccessControlConfigurationName: AccessControlConfigurationNameSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    Description: DescriptionSchema,
    HierarchicalPrincipal: HierarchicalPrincipalSchema,
    HierarchicalPrincipalList: HierarchicalPrincipalListSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    Principal: PrincipalSchema,
    PrincipalList: PrincipalListSchema,
    PrincipalName: PrincipalNameSchema,
    PrincipalType: PrincipalTypeSchema,
    ReadAccessType: ReadAccessTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateAccessControlConfigurationRequest: UpdateAccessControlConfigurationRequestSchema,
    UpdateAccessControlConfigurationResponse: UpdateAccessControlConfigurationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceUpdateaccesscontrolconfigurationModel.UpdateAccessControlConfigurationHeaders,
      body: 'UpdateAccessControlConfigurationRequest',
      response: {
        200: 'UpdateAccessControlConfigurationResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'ConflictException',
        483: 'ResourceNotFoundException',
        484: 'AccessDeniedException',
        485: 'ServiceQuotaExceededException',
        486: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "<p>Updates an access control configuration for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.</p> <p>You can update an access control configuration you created without indexing all of your documents again. For example, your index contains top-secret company documents that only certain employees or users should access. You created an 'allow' access control configuration for one user who recently joined the 'top-secret' team, switching from a team with 'deny' access to top-secret documents. However, the user suddenly returns to their previous team and should no longer have access to top secret documents. You can update the access control configuration to re-configure access control for your documents as circumstances change.</p> <p>You call the <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_BatchPutDocument.html\">BatchPutDocument</a> API to apply the updated access control configuration, with the <code>AccessControlConfigurationId</code> included in the <a href=\"https://docs.aws.amazon.com/kendra/latest/dg/API_Document.html\">Document</a> object. If you use an S3 bucket as a data source, you synchronize your data source to apply the <code>AccessControlConfigurationId</code> in the <code>.metadata.json</code> file. Amazon Kendra currently only supports access control configuration for S3 data sources and documents indexed using the <code>BatchPutDocument</code> API.</p>",
        operationId: 'UpdateAccessControlConfiguration',
      },
    },
  )
