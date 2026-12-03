import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConversationUuidSchema,
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  CreateCallResponseSchema,
  DTMFResponseSchema,
  GetCallResponseSchema,
  GetCallsResponseSchema,
  LanguageSchema,
  StartStreamResponseSchema,
  StartTalkResponseSchema,
  StopStreamResponseSchema,
  StopTalkResponseSchema,
  StyleSchema,
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
  VoiceNameSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        'status?':
          "'started' | 'ringing' | 'answered' | 'machine' | 'completed' | 'busy' | 'cancelled' | 'failed' | 'rejected' | 'timeout' | 'unanswered'",
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'record_index?': 'number.integer',
        'order?': "'asc' | 'desc'",
        'conversation_uuid?': ConversationUuidSchema,
      }),
    )
    .output(GetCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(type(CreateCallRequestNccoSchema).or(CreateCallRequestAnswerUrlSchema))
    .output(CreateCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUuid: t.procedure
    .input(type({ uuid: 'string' }))
    .output(GetCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuid: t.procedure
    .input(
      type({
        uuid: 'string',
        body: type(
          type(
            type(
              type(
                type(
                  type(UpdateCallRequestTransferNccoSchema).or(
                    UpdateCallRequestTransferAnswerUrlSchema,
                  ),
                ).or(UpdateCallRequestHangupSchema),
              ).or(UpdateCallRequestMuteSchema),
            ).or(UpdateCallRequestUnmuteSchema),
          ).or(UpdateCallRequestEarmuffSchema),
        ).or(UpdateCallRequestUnearmuffSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidDtmf: t.procedure
    .input(type({ uuid: 'string', 'digits?': type('string').describe('The digits to send') }))
    .output(DTMFResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidStream: t.procedure
    .input(
      type({
        uuid: 'string',
        'level?': type('string').describe(
          'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
        ),
        'loop?': type('number.integer').describe(
          'the number of times to play the file, 0 for infinite',
        ),
        stream_url: 'string[]',
      }),
    )
    .output(StartStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUuidStream: t.procedure
    .input(type({ uuid: 'string' }))
    .output(StopStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidTalk: t.procedure
    .input(
      type({
        uuid: 'string',
        'language?': LanguageSchema,
        'level?': type('string').describe(
          'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
        ),
        'loop?': type('number.integer').describe(
          'The number of times to repeat the text the file, 0 for infinite',
        ),
        'premium?': type('boolean').describe(
          'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
        ),
        'style?': StyleSchema,
        text: type('string').describe('The text to read'),
        'voice_name?': VoiceNameSchema,
      }),
    )
    .output(StartTalkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUuidTalk: t.procedure
    .input(type({ uuid: 'string' }))
    .output(StopTalkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
