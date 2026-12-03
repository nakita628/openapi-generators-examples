import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { ProductmoduleModel } from './model'

export const productmodule = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/productmodule', () => { throw new Error('Not implemented') }, {
    response: {
      200: ProductmoduleModel.listProductModulesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Product Module'],
      summary: 'List Product Modules',
      description: 'Return a list of all Product Modules for the current Vendor',
      operationId: 'listProductModules',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/productmodule', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProductmoduleModel.createProductModuleBody,
    response: {
      200: 'Netlicensing',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Product Module'],
      summary: 'Create Product Module',
      description: 'Creates a new Product Module',
      operationId: 'createProductModule',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/productmodule/:productModuleNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductmoduleModel.getProductModuleParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Product Module'],
      summary: 'Get Product Module',
      description: "Return a Product Module by 'productModuleNumber'",
      operationId: 'getProductModule',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/productmodule/:productModuleNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProductmoduleModel.updateProductModuleParams,
    body: ProductmoduleModel.updateProductModuleBody,
    response: {
      200: 'Netlicensing',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Product Module'],
      summary: 'Update Product Module',
      description:
        'Sets the provided properties to a Product Module. Return an updated Product Module',
      operationId: 'updateProductModule',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/productmodule/:productModuleNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductmoduleModel.deleteProductModuleParams,
    query: ProductmoduleModel.deleteProductModuleQuery,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Product Module'],
      summary: 'Delete Product Module',
      description: "Delete a Product Module by 'number'",
      operationId: 'deleteProductModule',
      security: [{ basicAuth: [] }],
    },
  })
