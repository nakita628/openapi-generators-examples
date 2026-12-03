import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('param', v.object({ filename: v.string() })),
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
    validator('param', v.object({ filename: v.string() })),
    validator('query', v.partial(v.object({ videoFileToken: v.string() }))),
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
    validator('param', v.object({ filename: v.string() })),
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
    validator('param', v.object({ filename: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          videoFileToken: v.string(),
          reinjectVideoFileToken: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
