import { Elysia, t } from 'elysia'
import { ImageModel } from './model'

export const image = new Elysia()
  .get('/image', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Images'],
      summary: 'Returns a simple image of the type suggest by the Accept header.',
      operationId: 'getImage',
    },
  })
  .get('/image/jpeg', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Images'],
      summary: 'Returns a simple JPEG image.',
      operationId: 'getImageJpeg',
    },
  })
  .get('/image/png', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Images'],
      summary: 'Returns a simple PNG image.',
      operationId: 'getImagePng',
    },
  })
  .get('/image/svg', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Images'],
      summary: 'Returns a simple SVG image.',
      operationId: 'getImageSvg',
    },
  })
  .get('/image/webp', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Images'],
      summary: 'Returns a simple WEBP image.',
      operationId: 'getImageWebp',
    },
  })
