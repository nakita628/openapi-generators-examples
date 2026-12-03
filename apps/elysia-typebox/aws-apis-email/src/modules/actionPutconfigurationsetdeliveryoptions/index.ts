import { Elysia, t } from 'elysia'
import { TlsPolicySchema } from '../../components/schemas'
import { ActionPutconfigurationsetdeliveryoptionsModel } from './model'

export const actionPutconfigurationsetdeliveryoptions = new Elysia()
  .model({ TlsPolicy: TlsPolicySchema })
  .get('/#Action=PutConfigurationSetDeliveryOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionPutconfigurationsetdeliveryoptionsModel.GET_PutConfigurationSetDeliveryOptionsQuery,
    headers:
      ActionPutconfigurationsetdeliveryoptionsModel.GET_PutConfigurationSetDeliveryOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Adds or updates the delivery options for a configuration set.',
      operationId: 'GET_PutConfigurationSetDeliveryOptions',
    },
  })
  .post('/#Action=PutConfigurationSetDeliveryOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionPutconfigurationsetdeliveryoptionsModel.POST_PutConfigurationSetDeliveryOptionsQuery,
    headers:
      ActionPutconfigurationsetdeliveryoptionsModel.POST_PutConfigurationSetDeliveryOptionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Adds or updates the delivery options for a configuration set.',
      operationId: 'POST_PutConfigurationSetDeliveryOptions',
    },
  })
