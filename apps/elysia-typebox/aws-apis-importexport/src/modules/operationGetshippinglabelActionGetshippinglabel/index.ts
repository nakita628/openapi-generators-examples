import { Elysia, t } from 'elysia'
import { OperationGetshippinglabelActionGetshippinglabelModel } from './model'

export const operationGetshippinglabelActionGetshippinglabel = new Elysia()
  .get('/#Operation=GetShippingLabel&Action=GetShippingLabel', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationGetshippinglabelActionGetshippinglabelModel.GET_GetShippingLabelQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
      operationId: 'GET_GetShippingLabel',
    },
  })
  .post('/#Operation=GetShippingLabel&Action=GetShippingLabel', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationGetshippinglabelActionGetshippinglabelModel.POST_GetShippingLabelQuery,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
      operationId: 'POST_GetShippingLabel',
    },
  })
