import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  describeRoute({
    description: 'Rotate an image by specified number of degrees',
    operationId: 'RotateImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(type('File')) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Rotate Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    type({
      degrees: type('string').describe('Number of degrees'),
      file: type('File').describe('Source image file'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
