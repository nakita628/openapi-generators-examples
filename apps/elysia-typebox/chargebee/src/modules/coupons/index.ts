import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  CouponSchema,
} from '../../components/schemas'
import { CouponsModel } from './model'

export const coupons = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Coupon: CouponSchema,
  })
  .get('/coupons', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CouponsModel.list_couponsQuery,
    headers: CouponsModel.list_couponsHeaders,
    response: {
      200: CouponsModel.list_couponsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'List coupons',
      description:
        'List all the available coupons that are created for a specific promotion or offers. You can find list of coupon codes that are currently active, expired, archived or deleted.\n',
      operationId: 'list_coupons',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/coupons/:coupon-id/update_for_items', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.update_a_coupon_for_itemsParams,
    headers: CouponsModel.update_a_coupon_for_itemsHeaders,
    body: CouponsModel.update_a_coupon_for_itemsBody,
    response: {
      200: CouponsModel.update_a_coupon_for_itemsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Update a coupon for items',
      description:
        'This API updates a coupon that is created for a specific promotion or offers.\n',
      operationId: 'update_a_coupon_for_items',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/coupons/:coupon-id/unarchive', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.unarchive_a_couponParams,
    headers: CouponsModel.unarchive_a_couponHeaders,
    response: {
      200: CouponsModel.unarchive_a_couponResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Unarchive a coupon',
      description: 'This API unarchives a specific coupon using the coupon ID.\n',
      operationId: 'unarchive_a_coupon',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/coupons/:coupon-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.delete_a_couponParams,
    headers: CouponsModel.delete_a_couponHeaders,
    response: {
      200: CouponsModel.delete_a_couponResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Delete a coupon',
      description:
        'If no Subscriptions/Invoices are linked to this Coupon, the Coupon will be deleted from your Chargebee site. This action cannot be undone.\n\nTo ensure that existing Subscriptions/Invoices are not affected, Coupons associated with them will not be deleted, but moved to "Archived" state. Once a Coupon has been archived, it cannot be edited or used again unless [unarchived](/docs/api/coupons/unarchive-a-coupon). Unused Coupons codes are deleted.\n',
      operationId: 'delete_a_coupon',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/coupons/copy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CouponsModel.copy_a_couponHeaders,
    body: CouponsModel.copy_a_couponBody,
    response: {
      200: CouponsModel.copy_a_couponResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Copy a coupon',
      description:
        "Copies a coupon over from one site to another. Copying of [archived](/docs/api/coupons/coupon-object#status) coupons is not supported.\n\nThe item prices that are linked to the coupon in the source site are also linked to the coupon in the destination site. However, this will only work if those item prices exist and with the same [ids](/docs/api/item_prices/item_price-object#id), in the destination site. Hence, it is recommended that the item prices be copied over before copying the coupons.\n\nThe value for [redemptions](/docs/api/coupons/coupon-object#redemptions) is not copied. It is set to `0` for the newly created coupon. Hence, if such a coupon had `expired` in the source site due to `redemptions` having reached [max_redemptions](/docs/api/coupons/coupon-object#max_redemptions), it's [status](/docs/api/coupons/coupon-object#status) would be `active` in the destination site.\n",
      operationId: 'copy_a_coupon',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/coupons/:coupon-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponsModel.retrieve_a_couponParams,
    headers: CouponsModel.retrieve_a_couponHeaders,
    response: {
      200: CouponsModel.retrieve_a_couponResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Retrieve a coupon',
      description: 'This API retrieves a specific coupon using the coupon ID.\n',
      operationId: 'retrieve_a_coupon',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/coupons/create_for_items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CouponsModel.create_a_coupon_for_itemsHeaders,
    body: CouponsModel.create_a_coupon_for_itemsBody,
    response: {
      200: CouponsModel.create_a_coupon_for_itemsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['coupons'],
      summary: 'Create a coupon for items',
      description: 'This API creates a new coupon for a specific promotion or offers.\n',
      operationId: 'create_a_coupon_for_items',
      security: [{ BasicAuth: [] }],
    },
  })
