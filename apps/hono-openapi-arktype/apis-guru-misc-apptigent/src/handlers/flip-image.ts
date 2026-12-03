import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  describeRoute({
    description: 'Flip an image (horizontal or vertical)',
    operationId: 'FlipImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(type('File')) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Flip Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    type({
      file: type('File').describe('Source image file'),
      orientation: type("'Horizontal' | 'Vertical'").describe('Horizontal or Vertical'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
