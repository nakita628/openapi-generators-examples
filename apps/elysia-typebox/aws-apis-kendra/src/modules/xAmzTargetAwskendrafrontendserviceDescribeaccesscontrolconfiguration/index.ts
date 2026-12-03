import { Elysia } from 'elysia'
import {
  AccessControlConfigurationIdSchema,
  AccessControlConfigurationNameSchema,
  AccessDeniedExceptionSchema,
  DataSourceIdSchema,
  DescribeAccessControlConfigurationRequestSchema,
  DescribeAccessControlConfigurationResponseSchema,
  DescriptionSchema,
  ErrorMessageSchema,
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
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDescribeaccesscontrolconfigurationModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDescribeaccesscontrolconfiguration = new Elysia()
  .model({
    AccessControlConfigurationId: AccessControlConfigurationIdSchema,
    AccessControlConfigurationName: AccessControlConfigurationNameSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DescribeAccessControlConfigurationRequest: DescribeAccessControlConfigurationRequestSchema,
    DescribeAccessControlConfigurationResponse: DescribeAccessControlConfigurationResponseSchema,
    Description: DescriptionSchema,
    ErrorMessage: ErrorMessageSchema,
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
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDescribeaccesscontrolconfigurationModel.DescribeAccessControlConfigurationHeaders,
      body: 'DescribeAccessControlConfigurationRequest',
      response: {
        200: 'DescribeAccessControlConfigurationResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'ResourceNotFoundException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Gets information about an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        operationId: 'DescribeAccessControlConfiguration',
      },
    },
  )
