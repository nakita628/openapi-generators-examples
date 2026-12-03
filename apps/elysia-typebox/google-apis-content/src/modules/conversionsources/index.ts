import { Elysia, t } from 'elysia'
import {
  AttributionSettingsSchema,
  AttributionSettingsConversionTypeSchema,
  ConversionSourceSchema,
  GoogleAnalyticsLinkSchema,
  ListConversionSourcesResponseSchema,
  MerchantCenterDestinationSchema,
} from '../../components/schemas'
import { ConversionsourcesModel } from './model'

export const conversionsources = new Elysia()
  .model({
    AttributionSettings: AttributionSettingsSchema,
    AttributionSettingsConversionType: AttributionSettingsConversionTypeSchema,
    ConversionSource: ConversionSourceSchema,
    GoogleAnalyticsLink: GoogleAnalyticsLinkSchema,
    ListConversionSourcesResponse: ListConversionSourcesResponseSchema,
    MerchantCenterDestination: MerchantCenterDestinationSchema,
  })
  .get('/:cssGroupId/conversionsources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsourcesModel.contentConversionsourcesListParams,
    query: ConversionsourcesModel.contentConversionsourcesListQuery,
    response: { 200: 'ListConversionSourcesResponse' },
    detail: {
      tags: ['conversionsources'],
      description: 'Retrieves the list of conversion sources the caller has access to.',
      operationId: 'content.conversionsources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/conversionsources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConversionsourcesModel.contentConversionsourcesCreateParams,
    query: ConversionsourcesModel.contentConversionsourcesCreateQuery,
    body: 'ConversionSource',
    response: { 200: 'ConversionSource' },
    detail: {
      tags: ['conversionsources'],
      description: 'Creates a new conversion source.',
      operationId: 'content.conversionsources.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/conversionsources/:conversionSourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsourcesModel.contentConversionsourcesGetParams,
    query: ConversionsourcesModel.contentConversionsourcesGetQuery,
    response: { 200: 'ConversionSource' },
    detail: {
      tags: ['conversionsources'],
      description: 'Fetches a conversion source.',
      operationId: 'content.conversionsources.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/conversionsources/:conversionSourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsourcesModel.contentConversionsourcesDeleteParams,
    query: ConversionsourcesModel.contentConversionsourcesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['conversionsources'],
      description:
        'Archives an existing conversion source. It will be recoverable for 30 days. This archiving behavior is not typical in the Content API and unique to this service.',
      operationId: 'content.conversionsources.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/:cssGroupId/conversionsources/:conversionSourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConversionsourcesModel.contentConversionsourcesPatchParams,
    query: ConversionsourcesModel.contentConversionsourcesPatchQuery,
    body: 'ConversionSource',
    response: { 200: 'ConversionSource' },
    detail: {
      tags: ['conversionsources'],
      description: 'Updates information of an existing conversion source.',
      operationId: 'content.conversionsources.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
