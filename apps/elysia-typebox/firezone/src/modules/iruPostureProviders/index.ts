import { Elysia, t } from 'elysia'
import {
  IruPostureProviderSchema,
  IruPostureProviderListResponseSchema,
  IruPostureProviderResponseSchema,
  IruPostureProviderUpdateRequestSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { IruPostureProvidersModel } from './model'

export const iruPostureProviders = new Elysia()
  .model({
    IruPostureProvider: IruPostureProviderSchema,
    IruPostureProviderListResponse: IruPostureProviderListResponseSchema,
    IruPostureProviderResponse: IruPostureProviderResponseSchema,
    IruPostureProviderUpdateRequest: IruPostureProviderUpdateRequestSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/iru_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IruPostureProvidersModel.PortalAPIIruPostureProviderControllerShowParams,
    response: {
      200: 'IruPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Posture Providers'],
      summary: 'Show an Iru posture provider',
      operationId: 'PortalAPI.IruPostureProviderController.show',
    },
  })
  .put('/iru_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IruPostureProvidersModel.PortalAPIIruPostureProviderControllerUpdateParams,
    body: 'IruPostureProviderUpdateRequest',
    response: {
      200: 'IruPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Posture Providers'],
      summary: 'Update an Iru posture provider',
      description:
        'Renames, enables, or disables an Iru posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Iru provider is left, `iru.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.IruPostureProviderController.update',
    },
  })
  .delete('/iru_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IruPostureProvidersModel.PortalAPIIruPostureProviderControllerDeleteParams,
    response: {
      200: 'IruPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Posture Providers'],
      summary: 'Delete an Iru posture provider',
      description:
        'Deletes an Iru posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Iru\nprovider is left, `iru.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.IruPostureProviderController.delete',
    },
  })
  .patch('/iru_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IruPostureProvidersModel.PortalAPIIruPostureProviderControllerUpdate2Params,
    body: 'IruPostureProviderUpdateRequest',
    response: {
      200: 'IruPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Posture Providers'],
      summary: 'Update an Iru posture provider',
      description:
        'Renames, enables, or disables an Iru posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Iru provider is left, `iru.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.IruPostureProviderController.update (2)',
    },
  })
  .get('/iru_posture_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: IruPostureProvidersModel.PortalAPIIruPostureProviderControllerIndexQuery,
    response: {
      200: 'IruPostureProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Iru Posture Providers'],
      summary: 'List Iru posture providers',
      operationId: 'PortalAPI.IruPostureProviderController.index',
    },
  })
