import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  describeRoute({
    description: 'Rotate an image by specified number of degrees',
    operationId: 'RotateImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(z.file()) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Rotate Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    z.object({
      degrees: z.string().meta({ description: 'Number of degrees' }),
      file: z.file().meta({ description: 'Source image file' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
