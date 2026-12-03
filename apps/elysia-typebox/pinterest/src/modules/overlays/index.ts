import { Elysia, t } from 'elysia'
import {
  OverlaySchema,
  OverlayCreateSchema,
  OverlayImageSchema,
  OverlayImageItemBase64Schema,
  OverlayImageItemUrlSchema,
  OverlayImageRatioSchema,
  OverlayImagesBase64Schema,
  OverlayImagesBase64UpdateSchema,
  OverlayImagesRequestSchema,
  OverlayImagesRequestUpdateSchema,
  OverlayImagesURLSchema,
  OverlayImagesURLUpdateSchema,
  OverlayUpdateSchema,
  PinterestLibErrorSchema,
} from '../../components/schemas'
import { OverlaysModel } from './model'

export const overlays = new Elysia()
  .model({
    Overlay: OverlaySchema,
    OverlayCreate: OverlayCreateSchema,
    OverlayImage: OverlayImageSchema,
    OverlayImageItemBase64: OverlayImageItemBase64Schema,
    OverlayImageItemUrl: OverlayImageItemUrlSchema,
    OverlayImageRatio: OverlayImageRatioSchema,
    OverlayImagesBase64: OverlayImagesBase64Schema,
    OverlayImagesBase64Update: OverlayImagesBase64UpdateSchema,
    OverlayImagesRequest: OverlayImagesRequestSchema,
    OverlayImagesRequestUpdate: OverlayImagesRequestUpdateSchema,
    OverlayImagesURL: OverlayImagesURLSchema,
    OverlayImagesURLUpdate: OverlayImagesURLUpdateSchema,
    OverlayUpdate: OverlayUpdateSchema,
    PinterestLibError: PinterestLibErrorSchema,
  })
  .get('/overlays', ({ query }) => { throw new Error('Not implemented') }, {
    query: OverlaysModel.overlaysListQuery,
    response: {
      200: OverlaysModel.overlaysListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['overlays'],
      summary: 'Get overlays',
      description:
        'Get a list of overlays. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      operationId: 'overlays/list',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .post('/overlays', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OverlayCreate',
    response: {
      200: 'Overlay',
      201: 'Overlay',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['overlays'],
      summary: 'Create overlay',
      description:
        "Create a new overlay. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods. To use an overlay in an ad account's ad groups, create it with the ad account owner's access token.",
      operationId: 'overlays/create',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .get('/overlays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OverlaysModel.overlaysReadParams,
    response: {
      200: 'Overlay',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['overlays'],
      summary: 'Get overlay',
      description:
        'Get an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      operationId: 'overlays/read',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .delete('/overlays/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OverlaysModel.overlaysDeleteParams,
    response: {
      200: 'Overlay',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['overlays'],
      summary: 'Delete overlay',
      description:
        'Delete an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      operationId: 'overlays/delete',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .patch('/overlays/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OverlaysModel.overlaysUpdateParams,
    body: 'OverlayUpdate',
    response: {
      200: 'Overlay',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['overlays'],
      summary: 'Update overlay',
      description:
        'Update an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      operationId: 'overlays/update',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
