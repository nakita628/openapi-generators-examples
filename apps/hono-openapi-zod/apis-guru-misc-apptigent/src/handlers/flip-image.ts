import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  describeRoute({
    description: 'Flip an image (horizontal or vertical)',
    operationId: 'FlipImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(z.file()) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Flip Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    z.object({
      file: z.file().meta({ description: 'Source image file' }),
      orientation: z
        .enum(['Horizontal', 'Vertical'])
        .default('Horizontal')
        .meta({ description: 'Horizontal or Vertical' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
