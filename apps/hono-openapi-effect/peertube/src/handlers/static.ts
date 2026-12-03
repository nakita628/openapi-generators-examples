import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ videoFileToken: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoFileToken: Schema.optionalKey(Schema.String),
          reinjectVideoFileToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
