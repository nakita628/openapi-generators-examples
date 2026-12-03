import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SpeakV2AcceptedResponseSchema,
  V2SpeakPostParametersBitRateSchema,
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersPrioritySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersTagSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2Speak: t.procedure
    .input(
      type({
        'callback?': 'string',
        'callback_method?': V2SpeakPostParametersCallbackMethodSchema,
        'mip_opt_out?': 'boolean',
        'tag?': V2SpeakPostParametersTagSchema,
        'bit_rate?': V2SpeakPostParametersBitRateSchema,
        'container?': V2SpeakPostParametersContainerSchema,
        'encoding?': V2SpeakPostParametersEncodingSchema,
        'expressivity?': V2SpeakPostParametersExpressivitySchema,
        model: 'string',
        'normalize_volume?': 'boolean',
        'sample_rate?': V2SpeakPostParametersSampleRateSchema,
        'speed?': 'number >= 0.5 & number <= 1.5 & number % 0.05',
        'priority?': V2SpeakPostParametersPrioritySchema,
        text: type('string').describe(
          'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        ),
      }),
    )
    .output(SpeakV2AcceptedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
