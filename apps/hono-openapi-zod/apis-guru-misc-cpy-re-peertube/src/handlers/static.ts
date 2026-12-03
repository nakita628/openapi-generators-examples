import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const staticHandler = new Hono()
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get private HLS video file',
      tags: ['Static Video Files'],
    }),
    validator('param', z.object({ filename: z.string() })),
    validator(
      'query',
      z.object({
        videoFileToken: z.string().exactOptional(),
        reinjectVideoFileToken: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get public HLS video file',
      tags: ['Static Video Files'],
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/webseed/private/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get private WebTorrent video file',
      tags: ['Static Video Files'],
    }),
    validator('param', z.object({ filename: z.string() })),
    validator('query', z.object({ videoFileToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/webseed/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '404': { description: 'not found' },
      },
      summary: 'Get public WebTorrent video file',
      tags: ['Static Video Files'],
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
