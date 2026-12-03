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
  CouponCodeSchema,
} from '../../components/schemas'
import { CouponCodesModel } from './model'

export const couponCodes = new Elysia()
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
    CouponCode: CouponCodeSchema,
  })
  .get('/coupon_codes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CouponCodesModel.list_coupon_codesQuery,
    headers: CouponCodesModel.list_coupon_codesHeaders,
    response: {
      200: CouponCodesModel.list_coupon_codesResponse200,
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
      tags: ['coupon_codes'],
      summary: 'List coupon codes',
      description: 'List the available coupon codes.\n',
      operationId: 'list_coupon_codes',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/coupon_codes/:coupon-code-code', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponCodesModel.retrieve_a_coupon_codeParams,
    headers: CouponCodesModel.retrieve_a_coupon_codeHeaders,
    response: {
      200: CouponCodesModel.retrieve_a_coupon_codeResponse200,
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
      tags: ['coupon_codes'],
      summary: 'Retrieve a coupon code',
      description: 'Retrieves a specific coupon code details.\n',
      operationId: 'retrieve_a_coupon_code',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/coupon_codes/:coupon-code-code/archive', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CouponCodesModel.archive_a_coupon_codeParams,
    headers: CouponCodesModel.archive_a_coupon_codeHeaders,
    response: {
      200: CouponCodesModel.archive_a_coupon_codeResponse200,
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
      tags: ['coupon_codes'],
      summary: 'Archive a coupon code',
      description:
        'Archives a coupon code thereby making it inactive. The archived coupon code cannot be applied to any subscription.\n',
      operationId: 'archive_a_coupon_code',
      security: [{ BasicAuth: [] }],
    },
  })
