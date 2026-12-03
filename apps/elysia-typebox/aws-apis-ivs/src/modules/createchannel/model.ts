import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreatechannelModel = {
  CreateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChannelBody: t.Object({
    authorized: t.Optional(
      t.Boolean({
        description:
          'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
      }),
    ),
    insecureIngest: t.Optional(
      t.Boolean({
        description:
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
      }),
    ),
    latencyMode: t.Optional(
      t.UnionEnum(['NORMAL', 'LOW'], {
        description:
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]*$',
        minLength: 0,
        maxLength: 128,
        description: 'Channel name.',
      }),
    ),
    recordingConfigurationArn: t.Optional(
      t.String({
        pattern: '^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
        minLength: 0,
        maxLength: 128,
        description:
          'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['BASIC', 'STANDARD'], {
        description:
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        default: undefined,
      }),
    ),
  }),
} as const

export type CreatechannelModel = {
  [k in keyof typeof CreatechannelModel]: UnwrapSchema<(typeof CreatechannelModel)[k]>
}
