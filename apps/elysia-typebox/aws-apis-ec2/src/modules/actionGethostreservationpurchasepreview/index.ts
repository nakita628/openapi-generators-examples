import { Elysia, t } from 'elysia'
import { ActionGethostreservationpurchasepreviewModel } from './model'

export const actionGethostreservationpurchasepreview = new Elysia()
  .get('/#Action=GetHostReservationPurchasePreview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGethostreservationpurchasepreviewModel.GET_GetHostReservationPurchasePreviewQuery,
    headers:
      ActionGethostreservationpurchasepreviewModel.GET_GetHostReservationPurchasePreviewHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation.</p> <p>This is a preview of the <a>PurchaseHostReservation</a> action and does not result in the offering being purchased.</p>',
      operationId: 'GET_GetHostReservationPurchasePreview',
    },
  })
  .post('/#Action=GetHostReservationPurchasePreview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGethostreservationpurchasepreviewModel.POST_GetHostReservationPurchasePreviewQuery,
    headers:
      ActionGethostreservationpurchasepreviewModel.POST_GetHostReservationPurchasePreviewHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Preview a reservation purchase with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation.</p> <p>This is a preview of the <a>PurchaseHostReservation</a> action and does not result in the offering being purchased.</p>',
      operationId: 'POST_GetHostReservationPurchasePreview',
    },
  })
