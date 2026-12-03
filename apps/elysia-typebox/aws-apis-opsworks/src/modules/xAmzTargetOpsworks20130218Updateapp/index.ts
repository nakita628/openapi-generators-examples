import { Elysia, t } from 'elysia'
import {
  AppAttributesSchema,
  AppTypeSchema,
  BooleanSchema,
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
  UpdateAppRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdateappModel } from './model'

export const xAmzTargetOpsworks20130218Updateapp = new Elysia()
  .model({
    AppAttributes: AppAttributesSchema,
    AppType: AppTypeSchema,
    Boolean: BooleanSchema,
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
    UpdateAppRequest: UpdateAppRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdateappModel.UpdateAppHeaders,
    body: 'UpdateAppRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a specified app.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Deploy or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateApp',
    },
  })
