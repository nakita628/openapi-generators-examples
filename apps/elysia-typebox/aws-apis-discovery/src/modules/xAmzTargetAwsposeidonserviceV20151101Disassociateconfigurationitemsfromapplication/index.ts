import { Elysia } from 'elysia'
import {
  ApplicationIdSchema,
  AuthorizationErrorExceptionSchema,
  ConfigurationIdSchema,
  ConfigurationIdListSchema,
  DisassociateConfigurationItemsFromApplicationRequestSchema,
  DisassociateConfigurationItemsFromApplicationResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101DisassociateconfigurationitemsfromapplicationModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Disassociateconfigurationitemsfromapplication =
  new Elysia()
    .model({
      ApplicationId: ApplicationIdSchema,
      AuthorizationErrorException: AuthorizationErrorExceptionSchema,
      ConfigurationId: ConfigurationIdSchema,
      ConfigurationIdList: ConfigurationIdListSchema,
      DisassociateConfigurationItemsFromApplicationRequest:
        DisassociateConfigurationItemsFromApplicationRequestSchema,
      DisassociateConfigurationItemsFromApplicationResponse:
        DisassociateConfigurationItemsFromApplicationResponseSchema,
      HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      InvalidParameterValueException: InvalidParameterValueExceptionSchema,
      ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwsposeidonserviceV20151101DisassociateconfigurationitemsfromapplicationModel.DisassociateConfigurationItemsFromApplicationHeaders,
        body: 'DisassociateConfigurationItemsFromApplicationRequest',
        response: {
          200: 'DisassociateConfigurationItemsFromApplicationResponse',
          480: 'AuthorizationErrorException',
          481: 'InvalidParameterException',
          482: 'InvalidParameterValueException',
          483: 'ServerInternalErrorException',
          484: 'HomeRegionNotSetException',
        },
        detail: {
          tags: [],
          description: 'Disassociates one or more configuration items from an application.',
          operationId: 'DisassociateConfigurationItemsFromApplication',
        },
      },
    )
