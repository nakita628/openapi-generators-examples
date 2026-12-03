import { Elysia, t } from 'elysia'
import {
  BundleEntitySchema,
  FormFieldEntitySchema,
  FormFieldSetEntitySchema,
  ImageEntitySchema,
} from '../../components/schemas'
import { BundlesModel } from './model'

export const bundles = new Elysia()
  .model({
    BundleEntity: BundleEntitySchema,
    FormFieldEntity: FormFieldEntitySchema,
    FormFieldSetEntity: FormFieldSetEntitySchema,
    ImageEntity: ImageEntitySchema,
  })
  .get('/bundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: BundlesModel.GetBundlesQuery,
    response: {
      200: BundlesModel.GetBundlesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundles'],
      summary: 'List Bundles',
      description: 'List Bundles',
      operationId: 'GetBundles',
    },
  })
  .post('/bundles', ({ body }) => { throw new Error('Not implemented') }, {
    body: BundlesModel.PostBundlesBody,
    response: {
      201: 'BundleEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundles'],
      summary: 'Create Bundle',
      description: 'Create Bundle',
      operationId: 'PostBundles',
    },
  })
  .get('/bundles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BundlesModel.GetBundlesIdParams,
    response: {
      200: 'BundleEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundles'],
      summary: 'Show Bundle',
      description: 'Show Bundle',
      operationId: 'GetBundlesId',
    },
  })
  .delete('/bundles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BundlesModel.DeleteBundlesIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundles'],
      summary: 'Delete Bundle',
      description: 'Delete Bundle',
      operationId: 'DeleteBundlesId',
    },
  })
  .patch('/bundles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BundlesModel.PatchBundlesIdParams,
    body: BundlesModel.PatchBundlesIdBody,
    response: {
      200: 'BundleEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundles'],
      summary: 'Update Bundle',
      description: 'Update Bundle',
      operationId: 'PatchBundlesId',
    },
  })
  .post('/bundles/:id/share', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BundlesModel.PostBundlesIdShareParams,
    body: BundlesModel.PostBundlesIdShareBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundles'],
      summary: 'Send email(s) with a link to bundle',
      description: 'Send email(s) with a link to bundle',
      operationId: 'PostBundlesIdShare',
    },
  })
