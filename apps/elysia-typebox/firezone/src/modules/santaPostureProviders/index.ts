import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  SantaPostureProviderSchema,
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
  SantaPostureProviderUpdateRequestSchema,
} from '../../components/schemas'
import { SantaPostureProvidersModel } from './model'

export const santaPostureProviders = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    SantaPostureProvider: SantaPostureProviderSchema,
    SantaPostureProviderListResponse: SantaPostureProviderListResponseSchema,
    SantaPostureProviderResponse: SantaPostureProviderResponseSchema,
    SantaPostureProviderUpdateRequest: SantaPostureProviderUpdateRequestSchema,
  })
  .get('/santa_posture_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SantaPostureProvidersModel.PortalAPISantaPostureProviderControllerIndexQuery,
    response: {
      200: 'SantaPostureProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Posture Providers'],
      summary: 'List Santa posture providers',
      operationId: 'PortalAPI.SantaPostureProviderController.index',
    },
  })
  .get('/santa_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SantaPostureProvidersModel.PortalAPISantaPostureProviderControllerShowParams,
    response: {
      200: 'SantaPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Posture Providers'],
      summary: 'Show a Santa posture provider',
      operationId: 'PortalAPI.SantaPostureProviderController.show',
    },
  })
  .put('/santa_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SantaPostureProvidersModel.PortalAPISantaPostureProviderControllerUpdateParams,
    body: 'SantaPostureProviderUpdateRequest',
    response: {
      200: 'SantaPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Posture Providers'],
      summary: 'Update a Santa posture provider',
      description:
        'Renames, enables, or disables a Santa posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Santa provider is left, `santa.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SantaPostureProviderController.update',
    },
  })
  .delete('/santa_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SantaPostureProvidersModel.PortalAPISantaPostureProviderControllerDeleteParams,
    response: {
      200: 'SantaPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Posture Providers'],
      summary: 'Delete a Santa posture provider',
      description:
        'Deletes a Santa posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Santa\nprovider is left, `santa.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.SantaPostureProviderController.delete',
    },
  })
  .patch('/santa_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SantaPostureProvidersModel.PortalAPISantaPostureProviderControllerUpdate2Params,
    body: 'SantaPostureProviderUpdateRequest',
    response: {
      200: 'SantaPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Santa Posture Providers'],
      summary: 'Update a Santa posture provider',
      description:
        'Renames, enables, or disables a Santa posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Santa provider is left, `santa.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SantaPostureProviderController.update (2)',
    },
  })
