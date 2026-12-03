import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('param', type({ filename: 'string' })),
    validator(
      'query',
      type({
        'videoFileToken?': 'string',
        'reinjectVideoFileToken?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ filename: 'string' })),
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
    validator('param', type({ filename: 'string' })),
    validator('query', type({ 'videoFileToken?': 'string' })),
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
    validator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
