import { Elysia } from 'elysia'
import {
  BooleanOptionalSchema,
  DescribeEndpointSettingsMessageSchema,
  DescribeEndpointSettingsResponseSchema,
  EndpointSettingSchema,
  EndpointSettingEnumValuesSchema,
  EndpointSettingTypeValueSchema,
  EndpointSettingsListSchema,
  IntegerOptionalSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeendpointsettingsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeendpointsettings = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    DescribeEndpointSettingsMessage: DescribeEndpointSettingsMessageSchema,
    DescribeEndpointSettingsResponse: DescribeEndpointSettingsResponseSchema,
    EndpointSetting: EndpointSettingSchema,
    EndpointSettingEnumValues: EndpointSettingEnumValuesSchema,
    EndpointSettingTypeValue: EndpointSettingTypeValueSchema,
    EndpointSettingsList: EndpointSettingsListSchema,
    IntegerOptional: IntegerOptionalSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribeendpointsettingsModel.DescribeEndpointSettingsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribeendpointsettingsModel.DescribeEndpointSettingsHeaders,
      body: 'DescribeEndpointSettingsMessage',
      response: { 200: 'DescribeEndpointSettingsResponse' },
      detail: {
        tags: [],
        description:
          'Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine.',
        operationId: 'DescribeEndpointSettings',
      },
    },
  )
