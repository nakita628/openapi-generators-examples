import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConditionSchema,
  ConfigurationSchema,
  ConfigurationItemTypeSchema,
  ConfigurationsSchema,
  FilterSchema,
  FilterValueSchema,
  FilterValuesSchema,
  FiltersSchema,
  HomeRegionNotSetExceptionSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ListConfigurationsRequestSchema,
  ListConfigurationsResponseSchema,
  NextTokenSchema,
  OrderByElementSchema,
  OrderByElementFieldNameSchema,
  OrderByListSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalErrorExceptionSchema,
  StringSchema,
  OrderStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101ListconfigurationsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Listconfigurations = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    Condition: ConditionSchema,
    Configuration: ConfigurationSchema,
    ConfigurationItemType: ConfigurationItemTypeSchema,
    Configurations: ConfigurationsSchema,
    Filter: FilterSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    Filters: FiltersSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListConfigurationsRequest: ListConfigurationsRequestSchema,
    ListConfigurationsResponse: ListConfigurationsResponseSchema,
    NextToken: NextTokenSchema,
    OrderByElement: OrderByElementSchema,
    OrderByElementFieldName: OrderByElementFieldNameSchema,
    OrderByList: OrderByListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    String: StringSchema,
    OrderString: OrderStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101ListconfigurationsModel.ListConfigurationsHeaders,
      body: 'ListConfigurationsRequest',
      response: {
        200: 'ListConfigurationsResponse',
        480: 'AuthorizationErrorException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterException',
        483: 'InvalidParameterValueException',
        484: 'ServerInternalErrorException',
        485: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves a list of configuration items as specified by the value passed to the required parameter <code>configurationType</code>. Optional filtering may be applied to refine search results.',
        operationId: 'ListConfigurations',
      },
    },
  )
