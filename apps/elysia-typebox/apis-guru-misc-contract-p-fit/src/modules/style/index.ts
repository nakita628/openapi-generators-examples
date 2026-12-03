import { Elysia, t } from 'elysia'
import { StyleModel } from './model'

export const style = new Elysia()
  .get('/style/custom.css', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 204: t.Void() },
    detail: {
      tags: ['style'],
      summary: 'Get the custom CSS file',
      operationId: 'get_style_sheet_resource',
    },
  })
  .post('/style/custom.css', ({ body }) => { throw new Error('Not implemented') }, {
    body: StyleModel.post_style_sheet_resourceBody,
    response: { 204: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['style'],
      summary: 'Upload the custom logo',
      description: '**Permission required:** edit_dashboard_settings',
      operationId: 'post_style_sheet_resource',
    },
  })
  .get('/style/logo.png', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['style'],
      summary: 'Get the custom logo',
      operationId: 'get_style_logo_resource',
    },
  })
  .post('/style/logo.png', ({ body }) => { throw new Error('Not implemented') }, {
    body: StyleModel.post_style_logo_resourceBody,
    response: { 204: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['style'],
      summary: 'Upload the custom logo',
      description: '**Permission required:** edit_dashboard_settings',
      operationId: 'post_style_logo_resource',
    },
  })
