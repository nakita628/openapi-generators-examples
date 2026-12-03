import { Elysia } from 'elysia'
import {
  DateSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListSecurityConfigurationsInputSchema,
  ListSecurityConfigurationsOutputSchema,
  MarkerSchema,
  SecurityConfigurationListSchema,
  SecurityConfigurationSummarySchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceListsecurityconfigurationsModel } from './model'

export const xAmzTargetElasticmapreduceListsecurityconfigurations = new Elysia()
  .model({
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListSecurityConfigurationsInput: ListSecurityConfigurationsInputSchema,
    ListSecurityConfigurationsOutput: ListSecurityConfigurationsOutputSchema,
    Marker: MarkerSchema,
    SecurityConfigurationList: SecurityConfigurationListSchema,
    SecurityConfigurationSummary: SecurityConfigurationSummarySchema,
    XmlString: XmlStringSchema,
  })
  .post(
    '/#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetElasticmapreduceListsecurityconfigurationsModel.ListSecurityConfigurationsQuery,
      headers:
        XAmzTargetElasticmapreduceListsecurityconfigurationsModel.ListSecurityConfigurationsHeaders,
      body: 'ListSecurityConfigurationsInput',
      response: {
        200: 'ListSecurityConfigurationsOutput',
        480: 'InternalServerException',
        481: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'Lists all the security configurations visible to this account, providing their creation dates and times, and their names. This call returns a maximum of 50 clusters per call, but returns a marker to track the paging of the cluster list across multiple ListSecurityConfigurations calls.',
        operationId: 'ListSecurityConfigurations',
      },
    },
  )
