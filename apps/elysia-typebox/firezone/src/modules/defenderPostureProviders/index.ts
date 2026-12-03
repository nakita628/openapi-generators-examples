import { Elysia, t } from 'elysia'
import {
  DefenderPostureProviderSchema,
  DefenderPostureProviderListResponseSchema,
  DefenderPostureProviderResponseSchema,
  DefenderPostureProviderUpdateRequestSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { DefenderPostureProvidersModel } from './model'

export const defenderPostureProviders = new Elysia()
  .model({
    DefenderPostureProvider: DefenderPostureProviderSchema,
    DefenderPostureProviderListResponse: DefenderPostureProviderListResponseSchema,
    DefenderPostureProviderResponse: DefenderPostureProviderResponseSchema,
    DefenderPostureProviderUpdateRequest: DefenderPostureProviderUpdateRequestSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/defender_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefenderPostureProvidersModel.PortalAPIDefenderPostureProviderControllerShowParams,
    response: {
      200: 'DefenderPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Posture Providers'],
      summary: 'Show a Defender posture provider',
      operationId: 'PortalAPI.DefenderPostureProviderController.show',
    },
  })
  .put('/defender_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DefenderPostureProvidersModel.PortalAPIDefenderPostureProviderControllerUpdateParams,
    body: 'DefenderPostureProviderUpdateRequest',
    response: {
      200: 'DefenderPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Posture Providers'],
      summary: 'Update a Defender posture provider',
      description:
        'Renames, enables, or disables a Defender posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Defender provider is left, `defender.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.DefenderPostureProviderController.update',
    },
  })
  .delete('/defender_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefenderPostureProvidersModel.PortalAPIDefenderPostureProviderControllerDeleteParams,
    response: {
      200: 'DefenderPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Posture Providers'],
      summary: 'Delete a Defender posture provider',
      description:
        'Deletes a Defender posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Defender\nprovider is left, `defender.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.DefenderPostureProviderController.delete',
    },
  })
  .patch('/defender_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DefenderPostureProvidersModel.PortalAPIDefenderPostureProviderControllerUpdate2Params,
    body: 'DefenderPostureProviderUpdateRequest',
    response: {
      200: 'DefenderPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Posture Providers'],
      summary: 'Update a Defender posture provider',
      description:
        'Renames, enables, or disables a Defender posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Defender provider is left, `defender.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.DefenderPostureProviderController.update (2)',
    },
  })
  .get('/defender_posture_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DefenderPostureProvidersModel.PortalAPIDefenderPostureProviderControllerIndexQuery,
    response: {
      200: 'DefenderPostureProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Defender Posture Providers'],
      summary: 'List Defender posture providers',
      operationId: 'PortalAPI.DefenderPostureProviderController.index',
    },
  })
