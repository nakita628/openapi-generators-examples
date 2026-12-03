import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { VideoVariantSchema } from '../components'

export const videoHandler = new Hono().get(
  '/video/variants',
  describeRoute({
    summary: 'Get a list of video variants available',
    operationId: 'GetVideoStreamOutputVariants',
    tags: ['Internal', 'Video'],
    responses: {
      '200': {
        description: 'List of available video variants',
        content: { 'application/json': { schema: resolver(type(VideoVariantSchema).array()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
