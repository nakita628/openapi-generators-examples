import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoVariantSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
