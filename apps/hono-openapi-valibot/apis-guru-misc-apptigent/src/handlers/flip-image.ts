import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  describeRoute({
    description: 'Flip an image (horizontal or vertical)',
    operationId: 'FlipImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(v.file()) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Flip Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    v.object({
      file: v.pipe(v.file(), v.description('Source image file')),
      orientation: v.pipe(
        v.optional(v.picklist(['Horizontal', 'Vertical']), 'Horizontal'),
        v.description('Horizontal or Vertical'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
