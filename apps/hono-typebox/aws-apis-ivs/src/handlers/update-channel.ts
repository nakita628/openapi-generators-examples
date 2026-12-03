import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateChannelHandler = new Hono().post(
  '/UpdateChannel',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      arn: Type.String({
        pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 128,
        description: 'ARN of the channel to be updated.',
      }),
      authorized: Type.Optional(
        Type.Boolean({
          description: 'Whether the channel is private (enabled for playback authorization).',
        }),
      ),
      insecureIngest: Type.Optional(
        Type.Boolean({
          description:
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        }),
      ),
      latencyMode: Type.Optional(
        Type.Union([Type.Literal('NORMAL'), Type.Literal('LOW')], {
          description:
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
        }),
      ),
      name: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9-_]*$',
          minLength: 0,
          maxLength: 128,
          description: 'Channel name.',
        }),
      ),
      recordingConfigurationArn: Type.Optional(
        Type.String({
          pattern: '^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
          minLength: 0,
          maxLength: 128,
          description:
            'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
        }),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('BASIC'), Type.Literal('STANDARD')], {
          description:
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
