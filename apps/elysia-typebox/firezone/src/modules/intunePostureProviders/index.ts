import { Elysia, t } from 'elysia'
import {
  IntunePostureProviderSchema,
  IntunePostureProviderListResponseSchema,
  IntunePostureProviderResponseSchema,
  IntunePostureProviderUpdateRequestSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { IntunePostureProvidersModel } from './model'

export const intunePostureProviders = new Elysia()
  .model({
    IntunePostureProvider: IntunePostureProviderSchema,
    IntunePostureProviderListResponse: IntunePostureProviderListResponseSchema,
    IntunePostureProviderResponse: IntunePostureProviderResponseSchema,
    IntunePostureProviderUpdateRequest: IntunePostureProviderUpdateRequestSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/intune_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntunePostureProvidersModel.PortalAPIIntunePostureProviderControllerShowParams,
    response: {
      200: 'IntunePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Posture Providers'],
      summary: 'Show an Intune posture provider',
      operationId: 'PortalAPI.IntunePostureProviderController.show',
    },
  })
  .put('/intune_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntunePostureProvidersModel.PortalAPIIntunePostureProviderControllerUpdateParams,
    body: 'IntunePostureProviderUpdateRequest',
    response: {
      200: 'IntunePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Posture Providers'],
      summary: 'Update an Intune posture provider',
      description:
        'Renames, enables, or disables an Intune posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Intune provider is left, `intune.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.IntunePostureProviderController.update',
    },
  })
  .delete('/intune_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntunePostureProvidersModel.PortalAPIIntunePostureProviderControllerDeleteParams,
    response: {
      200: 'IntunePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Posture Providers'],
      summary: 'Delete an Intune posture provider',
      description:
        'Deletes an Intune posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Intune\nprovider is left, `intune.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.IntunePostureProviderController.delete',
    },
  })
  .patch('/intune_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntunePostureProvidersModel.PortalAPIIntunePostureProviderControllerUpdate2Params,
    body: 'IntunePostureProviderUpdateRequest',
    response: {
      200: 'IntunePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Posture Providers'],
      summary: 'Update an Intune posture provider',
      description:
        'Renames, enables, or disables an Intune posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Intune provider is left, `intune.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.IntunePostureProviderController.update (2)',
    },
  })
  .get('/intune_posture_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntunePostureProvidersModel.PortalAPIIntunePostureProviderControllerIndexQuery,
    response: {
      200: 'IntunePostureProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Intune Posture Providers'],
      summary: 'List Intune posture providers',
      operationId: 'PortalAPI.IntunePostureProviderController.index',
    },
  })
