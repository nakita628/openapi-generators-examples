import { Elysia, t } from 'elysia'
import { ThumbnailsModel } from './model'

export const thumbnails = new Elysia().get('/thumbnails/satellite/:area', ({ params }) => { throw new Error('Not implemented') }, {
  params: ThumbnailsModel.satellite_thumbnailsParams,
  response: { 200: t.Void(), default: t.Void() },
  detail: {
    tags: [],
    description:
      'Returns a thumbnail image for a satellite region. Image services in API are deprecated.',
    operationId: 'satellite_thumbnails',
  },
})
