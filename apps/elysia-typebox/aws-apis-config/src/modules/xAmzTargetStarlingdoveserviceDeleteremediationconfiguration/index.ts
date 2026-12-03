import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  DeleteRemediationConfigurationRequestSchema,
  DeleteRemediationConfigurationResponseSchema,
  InsufficientPermissionsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  RemediationInProgressExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteremediationconfigurationModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteremediationconfiguration = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    DeleteRemediationConfigurationRequest: DeleteRemediationConfigurationRequestSchema,
    DeleteRemediationConfigurationResponse: DeleteRemediationConfigurationResponseSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NoSuchRemediationConfigurationException: NoSuchRemediationConfigurationExceptionSchema,
    RemediationInProgressException: RemediationInProgressExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteremediationconfigurationModel.DeleteRemediationConfigurationHeaders,
      body: 'DeleteRemediationConfigurationRequest',
      response: {
        200: 'DeleteRemediationConfigurationResponse',
        480: 'NoSuchRemediationConfigurationException',
        481: 'RemediationInProgressException',
        482: 'InsufficientPermissionsException',
        483: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description: 'Deletes the remediation configuration.',
        operationId: 'DeleteRemediationConfiguration',
      },
    },
  )
