import { Elysia, t } from 'elysia'
import {
  ScheduleTemplateCollectionSchema,
  ScheduleTemplateResponseSchema,
  SupportedConfigurationSchema,
} from '../../components/schemas'
import { ScheduleTemplateModel } from './model'

export const scheduleTemplate = new Elysia()
  .model({
    ScheduleTemplateCollection: ScheduleTemplateCollectionSchema,
    ScheduleTemplateResponse: ScheduleTemplateResponseSchema,
    SupportedConfiguration: SupportedConfigurationSchema,
  })
  .get('/schedule_template', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduleTemplateModel.getScheduleTemplatesQuery,
    response: { 200: 'ScheduleTemplateCollection', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['schedule'],
      description:
        'This method retrieves an array containing the details and status of all schedule templates based on the specified <strong>feed_type</strong>. Use this method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
      operationId: 'getScheduleTemplates',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
    },
  })
  .get('/schedule_template/:schedule_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduleTemplateModel.getScheduleTemplateParams,
    response: { 200: 'ScheduleTemplateResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['schedule'],
      description:
        'This method retrieves the details of the specified template. Specify the template to retrieve using the <strong>schedule_template_id</strong> path parameter. Use the <strong>getScheduleTemplates</strong> method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
      operationId: 'getScheduleTemplate',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
    },
  })
