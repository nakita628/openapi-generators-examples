import { Elysia } from 'elysia'
import {
  AppAttributesSchema,
  AppTypeSchema,
  BooleanSchema,
  CreateAppRequestSchema,
  CreateAppResultSchema,
  DataSourceSchema,
  DataSourcesSchema,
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
import { XAmzTargetOpsworks20130218CreateappModel } from './model'

export const xAmzTargetOpsworks20130218Createapp = new Elysia()
  .model({
    AppAttributes: AppAttributesSchema,
    AppType: AppTypeSchema,
    Boolean: BooleanSchema,
    CreateAppRequest: CreateAppRequestSchema,
    CreateAppResult: CreateAppResultSchema,
    DataSource: DataSourceSchema,
    DataSources: DataSourcesSchema,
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
  .post('/#X-Amz-Target=OpsWorks_20130218.CreateApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218CreateappModel.CreateAppHeaders,
    body: 'CreateAppRequest',
    response: {
      200: 'CreateAppResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an app for a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CreateApp',
    },
  })
