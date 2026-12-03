import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const imageHandler = new Hono()
  .get(
    '/image',
    describeRoute({
      responses: { '200': { description: 'An image.' } },
      summary: 'Returns a simple image of the type suggest by the Accept header.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/image/jpeg',
    describeRoute({
      responses: { '200': { description: 'A JPEG image.' } },
      summary: 'Returns a simple JPEG image.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/image/png',
    describeRoute({
      responses: { '200': { description: 'A PNG image.' } },
      summary: 'Returns a simple PNG image.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/image/svg',
    describeRoute({
      responses: { '200': { description: 'An SVG image.' } },
      summary: 'Returns a simple SVG image.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/image/webp',
    describeRoute({
      responses: { '200': { description: 'A WEBP image.' } },
      summary: 'Returns a simple WEBP image.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
