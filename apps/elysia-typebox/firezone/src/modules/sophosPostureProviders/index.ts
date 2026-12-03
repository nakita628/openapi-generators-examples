import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  SophosPostureProviderSchema,
  SophosPostureProviderListResponseSchema,
  SophosPostureProviderResponseSchema,
  SophosPostureProviderUpdateRequestSchema,
} from '../../components/schemas'
import { SophosPostureProvidersModel } from './model'

export const sophosPostureProviders = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    SophosPostureProvider: SophosPostureProviderSchema,
    SophosPostureProviderListResponse: SophosPostureProviderListResponseSchema,
    SophosPostureProviderResponse: SophosPostureProviderResponseSchema,
    SophosPostureProviderUpdateRequest: SophosPostureProviderUpdateRequestSchema,
  })
  .get('/sophos_posture_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SophosPostureProvidersModel.PortalAPISophosPostureProviderControllerIndexQuery,
    response: {
      200: 'SophosPostureProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Posture Providers'],
      summary: 'List Sophos posture providers',
      operationId: 'PortalAPI.SophosPostureProviderController.index',
    },
  })
  .get('/sophos_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SophosPostureProvidersModel.PortalAPISophosPostureProviderControllerShowParams,
    response: {
      200: 'SophosPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Posture Providers'],
      summary: 'Show a Sophos posture provider',
      operationId: 'PortalAPI.SophosPostureProviderController.show',
    },
  })
  .put('/sophos_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SophosPostureProvidersModel.PortalAPISophosPostureProviderControllerUpdateParams,
    body: 'SophosPostureProviderUpdateRequest',
    response: {
      200: 'SophosPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Posture Providers'],
      summary: 'Update a Sophos posture provider',
      description:
        'Renames, enables, or disables a Sophos posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Sophos provider is left, `sophos.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SophosPostureProviderController.update',
    },
  })
  .delete('/sophos_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SophosPostureProvidersModel.PortalAPISophosPostureProviderControllerDeleteParams,
    response: {
      200: 'SophosPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Posture Providers'],
      summary: 'Delete a Sophos posture provider',
      description:
        'Deletes a Sophos posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Sophos\nprovider is left, `sophos.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.SophosPostureProviderController.delete',
    },
  })
  .patch('/sophos_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SophosPostureProvidersModel.PortalAPISophosPostureProviderControllerUpdate2Params,
    body: 'SophosPostureProviderUpdateRequest',
    response: {
      200: 'SophosPostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Sophos Posture Providers'],
      summary: 'Update a Sophos posture provider',
      description:
        'Renames, enables, or disables a Sophos posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Sophos provider is left, `sophos.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SophosPostureProviderController.update (2)',
    },
  })
