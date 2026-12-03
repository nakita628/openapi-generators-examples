import { Elysia } from 'elysia'
import {
  AppSchema,
  AppAttributesSchema,
  AppTypeSchema,
  AppsSchema,
  BooleanSchema,
  DataSourceSchema,
  DataSourcesSchema,
  DescribeAppsRequestSchema,
  DescribeAppsResultSchema,
  EnvironmentVariableSchema,
  EnvironmentVariablesSchema,
  ResourceNotFoundExceptionSchema,
  SourceSchema,
  SourceTypeSchema,
  SslConfigurationSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeappsModel } from './model'

export const xAmzTargetOpsworks20130218Describeapps = new Elysia()
  .model({
    App: AppSchema,
    AppAttributes: AppAttributesSchema,
    AppType: AppTypeSchema,
    Apps: AppsSchema,
    Boolean: BooleanSchema,
    DataSource: DataSourceSchema,
    DataSources: DataSourcesSchema,
    DescribeAppsRequest: DescribeAppsRequestSchema,
    DescribeAppsResult: DescribeAppsResultSchema,
    EnvironmentVariable: EnvironmentVariableSchema,
    EnvironmentVariables: EnvironmentVariablesSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Source: SourceSchema,
    SourceType: SourceTypeSchema,
    SslConfiguration: SslConfigurationSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeApps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribeappsModel.DescribeAppsHeaders,
    body: 'DescribeAppsRequest',
    response: {
      200: 'DescribeAppsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Requests a description of a specified set of apps.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeApps',
    },
  })
