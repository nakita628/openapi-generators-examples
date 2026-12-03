import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  audio_generate_2Query: t.Object({
    callback: t.Optional(t.String()),
    callback_method: t.Optional(
      t.UnionEnum(['POST', 'PUT'], {
        title: 'V2SpeakPostParametersCallbackMethod',
        default: 'POST',
      }),
    ),
    mip_opt_out: t.Optional(t.Boolean({ default: false })),
    tag: t.Optional(
      t.Union([t.String(), t.Array(t.String())], { title: 'V2SpeakPostParametersTag' }),
    ),
    bit_rate: t.Optional(
      t.Union(
        [
          t.UnionEnum(['8000', '16000', '24000', '32000', '40000', '48000'], {
            title: 'V2SpeakPostParametersBitRate0',
            description:
              'Encoding - mp3(default). Supported bitrates - 8000, 16000, 24000, 32000, 40000, 48000(default) bps.',
            default: undefined,
          }),
          t.Integer({ minimum: 4000, maximum: 650000 }),
          t.Integer({ minimum: 4000, maximum: 192000 }),
        ],
        { title: 'V2SpeakPostParametersBitRate', default: 48000 },
      ),
    ),
    container: t.Optional(
      t.Union(
        [
          t.Literal('none', {
            title: 'V2SpeakPostParametersContainer0',
            description: 'No container.',
          }),
          t.Literal('wav', {
            title: 'V2SpeakPostParametersContainer1',
            description:
              'Encoding - linear16. Supported container - wav (default), or no container.',
          }),
          t.Literal('wav', {
            title: 'V2SpeakPostParametersContainer2',
            description: 'Encoding - mulaw. Supported container - wav (default), or no container.',
          }),
          t.Literal('wav', {
            title: 'V2SpeakPostParametersContainer3',
            description: 'Encoding - alaw. Supported container - wav (default), or no container.',
          }),
          t.Literal('ogg', {
            title: 'V2SpeakPostParametersContainer4',
            description: 'Encoding - opus. Supported container - ogg (default).',
          }),
        ],
        { title: 'V2SpeakPostParametersContainer', default: 'wav' },
      ),
    ),
    encoding: t.Optional(
      t.Union(
        [
          t.Literal('linear16', {
            title: 'V2SpeakPostParametersEncoding0',
            description:
              'Encoding - linear16. Uncompressed, high-quality audio format often used for telephony or audio processing.',
          }),
          t.Literal('flac', {
            title: 'V2SpeakPostParametersEncoding1',
            description: 'Encoding - flac. Lossless audio format for high-quality compression.',
          }),
          t.Literal('mulaw', {
            title: 'V2SpeakPostParametersEncoding2',
            description: 'Encoding - mulaw. Compressed audio format commonly used in telephony.',
          }),
          t.Literal('alaw', {
            title: 'V2SpeakPostParametersEncoding3',
            description: 'Encoding - alaw. Similar to mulaw but used in international telephony.',
          }),
          t.Literal('mp3', {
            title: 'V2SpeakPostParametersEncoding4',
            description: 'Encoding - mp3. Popular compressed audio format for music and streaming.',
          }),
          t.Literal('opus', {
            title: 'V2SpeakPostParametersEncoding5',
            description:
              'Encoding - opus. High-compression audio format optimized for real-time communications.',
          }),
          t.Literal('aac', {
            title: 'V2SpeakPostParametersEncoding6',
            description:
              'Encoding - aac. Advanced audio format offering better quality at smaller file sizes than mp3.',
          }),
        ],
        { title: 'V2SpeakPostParametersEncoding', default: 'mp3' },
      ),
    ),
    expressivity: t.Optional(
      t.UnionEnum(['-2', '-1', '0', '1', '2'], {
        title: 'V2SpeakPostParametersExpressivity',
        default: 0,
      }),
    ),
    model: t.String(),
    normalize_volume: t.Optional(t.Boolean({ default: true })),
    sample_rate: t.Optional(
      t.Union(
        [
          t.UnionEnum(['8000', '16000', '24000', '32000', '44100', '48000'], {
            title: 'V2SpeakPostParametersSampleRate0',
            description:
              'Encoding - linear16. Supported sample rates - 8000, 16000, 24000, 32000, 44100, 48000 Hz.',
            default: undefined,
          }),
          t.UnionEnum(['8000', '16000'], {
            title: 'V2SpeakPostParametersSampleRate1',
            description: 'Encoding - mulaw. Supported sample rates - 8000, 16000 Hz.',
            default: undefined,
          }),
          t.UnionEnum(['8000', '16000'], {
            title: 'V2SpeakPostParametersSampleRate2',
            description: 'Encoding - alaw. Supported sample rates - 8000, 16000 Hz.',
            default: undefined,
          }),
          t.UnionEnum(['8000', '16000', '22050', '32000', '48000'], {
            title: 'V2SpeakPostParametersSampleRate3',
            description:
              'Encoding - flac. Supported sample rates - 8000, 16000, 22050, 32000, 48000 Hz.',
            default: undefined,
          }),
        ],
        { title: 'V2SpeakPostParametersSampleRate', default: 24000 },
      ),
    ),
    speed: t.Optional(
      t.Number({ format: 'double', minimum: 0.5, maximum: 1.5, multipleOf: 0.05, default: 1 }),
    ),
    priority: t.Optional(t.Literal('low', { title: 'V2SpeakPostParametersPriority' })),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
