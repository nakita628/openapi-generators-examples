import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationIdSchema,
  ConfigurationIdListSchema,
  DescribeConfigurationsAttributeSchema,
  DescribeConfigurationsAttributesSchema,
  DescribeConfigurationsRequestSchema,
  DescribeConfigurationsResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101DescribeconfigurationsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Describeconfigurations = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationId: ConfigurationIdSchema,
    ConfigurationIdList: ConfigurationIdListSchema,
    DescribeConfigurationsAttribute: DescribeConfigurationsAttributeSchema,
    DescribeConfigurationsAttributes: DescribeConfigurationsAttributesSchema,
    DescribeConfigurationsRequest: DescribeConfigurationsRequestSchema,
    DescribeConfigurationsResponse: DescribeConfigurationsResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101DescribeconfigurationsModel.DescribeConfigurationsHeaders,
      body: 'DescribeConfigurationsRequest',
      response: {
        200: 'DescribeConfigurationsResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves attributes for a list of configuration item IDs.</p> <note> <p>All of the supplied IDs must be for the same asset type from one of the following:</p> <ul> <li> <p>server</p> </li> <li> <p>application</p> </li> <li> <p>process</p> </li> <li> <p>connection</p> </li> </ul> <p>Output fields are specific to the asset type specified. For example, the output for a <i>server</i> configuration item includes a list of attributes about the server, such as host name, operating system, number of network cards, etc.</p> <p>For a complete list of outputs for each asset type, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#DescribeConfigurations">Using the DescribeConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> </note>',
        operationId: 'DescribeConfigurations',
      },
    },
  )
