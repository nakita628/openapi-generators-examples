import { Elysia, t } from 'elysia'
import {
  AthenaIntegrationSchema,
  AthenaIntegrationsSetSchema,
  MillisecondDateTimeSchema,
  PartitionLoadFrequencySchema,
  StringSchema,
} from '../../components/schemas'
import { ActionGetflowlogsintegrationtemplateModel } from './model'

export const actionGetflowlogsintegrationtemplate = new Elysia()
  .model({
    AthenaIntegration: AthenaIntegrationSchema,
    AthenaIntegrationsSet: AthenaIntegrationsSetSchema,
    MillisecondDateTime: MillisecondDateTimeSchema,
    PartitionLoadFrequency: PartitionLoadFrequencySchema,
    String: StringSchema,
  })
  .get('/#Action=GetFlowLogsIntegrationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetflowlogsintegrationtemplateModel.GET_GetFlowLogsIntegrationTemplateQuery,
    headers: ActionGetflowlogsintegrationtemplateModel.GET_GetFlowLogsIntegrationTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following:</p> <ul> <li> <p>Create a table in Athena that maps fields to a custom log format</p> </li> <li> <p>Create a Lambda function that updates the table with new partitions on a daily, weekly, or monthly basis</p> </li> <li> <p>Create a table partitioned between two timestamps in the past</p> </li> <li> <p>Create a set of named queries in Athena that you can use to get started quickly</p> </li> </ul>',
      operationId: 'GET_GetFlowLogsIntegrationTemplate',
    },
  })
  .post('/#Action=GetFlowLogsIntegrationTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetflowlogsintegrationtemplateModel.POST_GetFlowLogsIntegrationTemplateQuery,
    headers: ActionGetflowlogsintegrationtemplateModel.POST_GetFlowLogsIntegrationTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following:</p> <ul> <li> <p>Create a table in Athena that maps fields to a custom log format</p> </li> <li> <p>Create a Lambda function that updates the table with new partitions on a daily, weekly, or monthly basis</p> </li> <li> <p>Create a table partitioned between two timestamps in the past</p> </li> <li> <p>Create a set of named queries in Athena that you can use to get started quickly</p> </li> </ul>',
      operationId: 'POST_GetFlowLogsIntegrationTemplate',
    },
  })
