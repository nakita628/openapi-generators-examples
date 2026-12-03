import { Elysia } from 'elysia'
import {
  ApplicationIdSchema,
  AssociateConfigurationItemsToApplicationRequestSchema,
  AssociateConfigurationItemsToApplicationResponseSchema,
  AuthorizationErrorExceptionSchema,
  ConfigurationIdSchema,
  ConfigurationIdListSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101AssociateconfigurationitemstoapplicationModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Associateconfigurationitemstoapplication =
  new Elysia()
    .model({
      ApplicationId: ApplicationIdSchema,
      AssociateConfigurationItemsToApplicationRequest:
        AssociateConfigurationItemsToApplicationRequestSchema,
      AssociateConfigurationItemsToApplicationResponse:
        AssociateConfigurationItemsToApplicationResponseSchema,
      AuthorizationErrorException: AuthorizationErrorExceptionSchema,
      ConfigurationId: ConfigurationIdSchema,
      ConfigurationIdList: ConfigurationIdListSchema,
      HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      InvalidParameterValueException: InvalidParameterValueExceptionSchema,
      ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwsposeidonserviceV20151101AssociateconfigurationitemstoapplicationModel.AssociateConfigurationItemsToApplicationHeaders,
        body: 'AssociateConfigurationItemsToApplicationRequest',
        response: {
          200: 'AssociateConfigurationItemsToApplicationResponse',
          480: 'AuthorizationErrorException',
          481: 'InvalidParameterException',
          482: 'InvalidParameterValueException',
          483: 'ServerInternalErrorException',
          484: 'HomeRegionNotSetException',
        },
        detail: {
          tags: [],
          description: 'Associates one or more configuration items with an application.',
          operationId: 'AssociateConfigurationItemsToApplication',
        },
      },
    )
