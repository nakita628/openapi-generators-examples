import { Elysia } from 'elysia'
import {
  SamsungPreviewSchema,
  SamsungPreviewSectionSchema,
  SamsungPreviewSectionTileSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { SamsungPreviewModel } from './model'

export const samsungPreview = new Elysia()
  .model({
    SamsungPreview: SamsungPreviewSchema,
    SamsungPreviewSection: SamsungPreviewSectionSchema,
    SamsungPreviewSectionTile: SamsungPreviewSectionTileSchema,
    ServiceError: ServiceErrorSchema,
  })
  .get('/samsung-preview', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'SamsungPreview',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        "Returns public preview for Samsung based on the page '/samsung-preview' configured in PresentationManager.\nThere is a hard limit of max 40 items to be returned. It splits evenly items count into the page rows, remaining items are added into the first row.\n",
      operationId: 'getPublicPreview',
    },
  })
