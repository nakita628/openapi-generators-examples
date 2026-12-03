import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const styleHandler = new Hono()
  .get(
    '/style/custom.css',
    describeRoute({
      operationId: 'get_style_sheet_resource',
      responses: { '200': { description: 'File Content' }, '204': { description: 'No Style' } },
      summary: 'Get the custom CSS file',
      tags: ['style'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/custom.css',
    describeRoute({
      description: '**Permission required:** edit_dashboard_settings',
      operationId: 'post_style_sheet_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '422': { description: 'File input invalid' },
      },
      summary: 'Upload the custom logo',
      tags: ['style'],
    }),
    validator('form', v.object({ file: v.pipe(v.file(), v.description('File to handle')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/logo.png',
    describeRoute({
      operationId: 'get_style_logo_resource',
      responses: { '200': { description: 'File Content' } },
      summary: 'Get the custom logo',
      tags: ['style'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/logo.png',
    describeRoute({
      description: '**Permission required:** edit_dashboard_settings',
      operationId: 'post_style_logo_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '422': { description: 'File input invalid' },
      },
      summary: 'Upload the custom logo',
      tags: ['style'],
    }),
    validator('form', v.object({ file: v.pipe(v.file(), v.description('File to handle')) })),
    (c) => { throw new Error('Not implemented') },
  )
