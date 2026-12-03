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
  VariantSchema,
} from '../../components/schemas'
import { VariantsModel } from './model'

export const variants = new Elysia()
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
    Variant: VariantSchema,
  })
  .get('/variants/:product-variant-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VariantsModel.retrieve_a_product_variantParams,
    headers: VariantsModel.retrieve_a_product_variantHeaders,
    response: {
      200: VariantsModel.retrieve_a_product_variantResponse200,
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
      tags: ['variants'],
      summary: 'Retrieve a product variant',
      description: 'This API is used to retrieve a product variant using `variant_id`\n.\n',
      operationId: 'retrieve_a_product_variant',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/variants/:product-variant-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VariantsModel.update_a_product_variantParams,
    headers: VariantsModel.update_a_product_variantHeaders,
    body: VariantsModel.update_a_product_variantBody,
    response: {
      200: VariantsModel.update_a_product_variantResponse200,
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
      tags: ['variants'],
      summary: 'Update a product variant',
      description: 'This API is used to modify a product variant.\n',
      operationId: 'update_a_product_variant',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/variants/:product-variant-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VariantsModel.delete_a_product_variantParams,
    headers: VariantsModel.delete_a_product_variantHeaders,
    response: {
      200: VariantsModel.delete_a_product_variantResponse200,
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
      tags: ['variants'],
      summary: 'Delete a product variant',
      description:
        'This API deletes a product variant and returns the delete attribute value as `true`\n. Deletion of a product variant is not allowed if there are `active`\nor `archived`\n`item_price_id`\nunder the variant. Once the variant is deleted, the `id`\nand `name`\nof the product variant can be reused.\n',
      operationId: 'delete_a_product_variant',
      security: [{ BasicAuth: [] }],
    },
  })
