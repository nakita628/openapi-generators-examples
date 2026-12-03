import { Elysia } from 'elysia'
import { VideoVariantSchema } from '../../components/schemas'
import { VideoModel } from './model'

export const video = new Elysia()
  .model({ VideoVariant: VideoVariantSchema })
  .get('/video/variants', () => { throw new Error('Not implemented') }, {
    response: { 200: VideoModel.GetVideoStreamOutputVariantsResponse200 },
    detail: {
      tags: ['Internal', 'Video'],
      summary: 'Get a list of video variants available',
      operationId: 'GetVideoStreamOutputVariants',
    },
  })
