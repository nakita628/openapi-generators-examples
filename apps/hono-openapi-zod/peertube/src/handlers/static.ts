import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const staticHandler = new Hono()
  .get(
    '/static/web-videos/:filename',
    describeRoute({
      operationId: 'getStaticWebVideoFile',
      tags: ['Static Video Files'],
      summary: 'Get public Web Video file',
      description: '**PeerTube >= 6.0**',
      responses: {
        '200': { description: 'successful operation' },
        '404': { description: 'not found' },
      },
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/web-videos/private/:filename',
    describeRoute({
      operationId: 'getStaticPrivateWebVideoFile',
      tags: ['Static Video Files'],
      summary: 'Get private Web Video file',
      description: '**PeerTube >= 6.0**',
      security: [{ OAuth2: [] }],
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
    }),
    validator('param', z.object({ filename: z.string() })),
    validator('query', z.object({ videoFileToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    describeRoute({
      operationId: 'getStaticHLSFile',
      tags: ['Static Video Files'],
      summary: 'Get public HLS video file',
      security: [{ OAuth2: [] }],
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    describeRoute({
      operationId: 'getStaticPrivateHLSFile',
      tags: ['Static Video Files'],
      summary: 'Get private HLS video file',
      security: [{ OAuth2: [] }],
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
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
