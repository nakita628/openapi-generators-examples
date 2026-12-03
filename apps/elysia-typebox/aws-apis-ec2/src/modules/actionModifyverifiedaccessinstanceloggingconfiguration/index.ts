import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  StringSchema,
  VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  VerifiedAccessLogS3DestinationOptionsSchema,
} from '../../components/schemas'
import { ActionModifyverifiedaccessinstanceloggingconfigurationModel } from './model'

export const actionModifyverifiedaccessinstanceloggingconfiguration = new Elysia()
  .model({
    Boolean: BooleanSchema,
    String: StringSchema,
    VerifiedAccessLogCloudWatchLogsDestinationOptions:
      VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
    VerifiedAccessLogKinesisDataFirehoseDestinationOptions:
      VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
    VerifiedAccessLogS3DestinationOptions: VerifiedAccessLogS3DestinationOptionsSchema,
  })
  .get('/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyverifiedaccessinstanceloggingconfigurationModel.GET_ModifyVerifiedAccessInstanceLoggingConfigurationQuery,
    headers:
      ActionModifyverifiedaccessinstanceloggingconfigurationModel.GET_ModifyVerifiedAccessInstanceLoggingConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the logging configuration for the specified Amazon Web Services Verified Access instance.',
      operationId: 'GET_ModifyVerifiedAccessInstanceLoggingConfiguration',
    },
  })
  .post('/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyverifiedaccessinstanceloggingconfigurationModel.POST_ModifyVerifiedAccessInstanceLoggingConfigurationQuery,
    headers:
      ActionModifyverifiedaccessinstanceloggingconfigurationModel.POST_ModifyVerifiedAccessInstanceLoggingConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the logging configuration for the specified Amazon Web Services Verified Access instance.',
      operationId: 'POST_ModifyVerifiedAccessInstanceLoggingConfiguration',
    },
  })
