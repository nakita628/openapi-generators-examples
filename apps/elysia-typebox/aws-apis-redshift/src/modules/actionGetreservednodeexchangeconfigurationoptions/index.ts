import { Elysia, t } from 'elysia'
import { ActionGetreservednodeexchangeconfigurationoptionsModel } from './model'

export const actionGetreservednodeexchangeconfigurationoptions = new Elysia()
  .get('/#Action=GetReservedNodeExchangeConfigurationOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetreservednodeexchangeconfigurationoptionsModel.GET_GetReservedNodeExchangeConfigurationOptionsQuery,
    headers:
      ActionGetreservednodeexchangeconfigurationoptionsModel.GET_GetReservedNodeExchangeConfigurationOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      operationId: 'GET_GetReservedNodeExchangeConfigurationOptions',
    },
  })
  .post('/#Action=GetReservedNodeExchangeConfigurationOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetreservednodeexchangeconfigurationoptionsModel.POST_GetReservedNodeExchangeConfigurationOptionsQuery,
    headers:
      ActionGetreservednodeexchangeconfigurationoptionsModel.POST_GetReservedNodeExchangeConfigurationOptionsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      operationId: 'POST_GetReservedNodeExchangeConfigurationOptions',
    },
  })
