import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  describeRoute({
    description: 'Rotate an image by specified number of degrees',
    operationId: 'RotateImage',
    responses: {
      '200': { content: { '*/*': { schema: resolver(v.file()) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(OutputStringSchema) } }, description: 'ERROR' },
    },
    summary: 'Files - Rotate Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    v.object({
      degrees: v.pipe(v.string(), v.description('Number of degrees')),
      file: v.pipe(v.file(), v.description('Source image file')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
