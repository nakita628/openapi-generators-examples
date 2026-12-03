import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CallControlCommandResultSchema,
  CallRequestSchema,
  CallSchema,
  CustomSipHeaderSchema,
  LoopcountSchema,
} from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  postCalls: t.procedure
    .input(CallRequestSchema)
    .output(type({ 'data?': CallSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallControlId: t.procedure
    .input(type({ call_control_id: 'string' }))
    .output(type({ 'data?': CallSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsAnswer: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'billing_group_id?': type('string.uuid').describe(
          'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'webhook_url?': type('string').describe(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        'webhook_url_method?': type("'POST' | 'GET'").describe(
          'HTTP request type used for `webhook_url`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsBridge: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'park_after_unbridge?': type('string').describe(
          'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
        ),
        'queue?': type('string').describe(
          "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsEnqueue: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'max_size?': type('number.integer').describe(
          "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
        ),
        'max_wait_time_secs?': type('number.integer').describe(
          'The number of seconds after which the call will be removed from the queue.',
        ),
        'queue_name?': type('string').describe(
          "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsForkStart: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'rx?': type('string').describe(
          "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
        ),
        'stream_type?': type("'raw' | 'decrypted'").describe(
          'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
        ),
        'target?': type('string').describe(
          "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
        ),
        'tx?': type('string').describe(
          "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsForkStop: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherStop: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherUsingAudio: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'audio_url?': type('string').describe(
          'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'inter_digit_timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of milliseconds to wait for input between digits.'),
        'invalid_audio_url?': type('string').describe(
          "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
        ),
        'invalid_media_name?': type('string').describe(
          "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
        ),
        'maximum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        ),
        'maximum_tries?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of times the file should be played if there is no input from the user on the call.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        'minimum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        ),
        'terminating_digit?': type('string').describe(
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        ),
        'timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
        ),
        'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherUsingSpeak: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'inter_digit_timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of milliseconds to wait for input between digits.'),
        'invalid_payload?': type('string').describe(
          "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
        ),
        language: type
          .enumerated(
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          )
          .describe('The language you want spoken.'),
        'maximum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
        ),
        'maximum_tries?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of times that a file should be played back if there is no input from the user on the call.',
        ),
        'minimum_digits?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
        ),
        payload: type('string').describe(
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        ),
        'payload_type?': type("'text' | 'ssml'").describe(
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        ),
        'service_level?': type("'basic' | 'premium'").describe(
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        ),
        'terminating_digit?': type('string').describe(
          'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
        ),
        'timeout_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
        ),
        'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
        voice: type("'male' | 'female'").describe(
          'The gender of the voice used to speak back the text.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsHangup: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsLeaveQueue: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsPlaybackStart: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'audio_url?': type('string').describe(
          'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'loop?': LoopcountSchema.describe(
          'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        'overlay?': type('boolean').describe(
          'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
        ),
        'stop?': type('string').describe(
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        ),
        'target_legs?': type('string').describe(
          'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsPlaybackStop: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'stop?': type('string').describe(
          'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordPause: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordResume: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordStart: t.procedure
    .input(
      type({
        call_control_id: 'string',
        channels: type("'single' | 'dual'").describe(
          'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        format: type("'wav' | 'mp3'").describe(
          'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
        ),
        'max_length?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
        ),
        'play_beep?': type('boolean').describe(
          'If enabled, a beep sound will be played at the start of a recording.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordStop: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRefer: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        'custom_headers?': type(CustomSipHeaderSchema)
          .array()
          .describe('Custom headers to be added to the SIP INVITE.'),
        sip_address: type('string').describe('The SIP URI to which the call will be referred to.'),
        'sip_auth_password?': type('string').describe(
          'SIP Authentication password used for SIP challenges.',
        ),
        'sip_auth_username?': type('string').describe(
          'SIP Authentication username used for SIP challenges.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsReject: t.procedure
    .input(
      type({
        call_control_id: 'string',
        cause: type("'CALL_REJECTED' | 'USER_BUSY'").describe('Cause for call rejection.'),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsSendDtmf: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        digits: type('string').describe(
          'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
        ),
        'duration_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsSpeak: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        language: type
          .enumerated(
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          )
          .describe('The language you want spoken.'),
        payload: type('string').describe(
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        ),
        'payload_type?': type("'text' | 'ssml'").describe(
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        ),
        'service_level?': type("'basic' | 'premium'").describe(
          'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
        ),
        'stop?': type('string').describe(
          'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
        ),
        voice: type("'male' | 'female'").describe(
          'The gender of the voice used to speak back the text.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTranscriptionStart: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'language?': type("'de' | 'en' | 'es' | 'fr' | 'it' | 'pl'").describe(
          'Language to use for speech recognition',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTranscriptionStop: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTransfer: t.procedure
    .input(
      type({
        call_control_id: 'string',
        'answering_machine_detection?': type(
          "'detect' | 'detect_beep' | 'detect_words' | 'greeting_end' | 'disabled'",
        ).describe(
          "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
        ),
        'answering_machine_detection_config?': type({
          'after_greeting_silence_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Silence duration threshold after a greeting message or voice for it be considered human.',
          ),
          'between_words_silence_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum threshold for silence between words.'),
          'greeting_duration_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
          ),
          'greeting_silence_duration_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
          ),
          'greeting_total_analysis_time_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
          ),
          'initial_silence_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If initial silence duration is greater than this value, consider it a machine.',
          ),
          'maximum_number_of_words?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'If number of detected words is greater than this value, consder it a machine.',
          ),
          'maximum_word_length_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('If a single word lasts longer than this threshold, consider it a machine.'),
          'silence_threshold?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Minimum noise threshold for any analysis.'),
          'total_analysis_time_millis?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Maximum timeout threshold for overall detection.'),
        }).describe(
          "Optional configuration parameters to modify 'answering_machine_detection' performance.",
        ),
        'audio_url?': type('string').describe(
          'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
        'custom_headers?': type(CustomSipHeaderSchema)
          .array()
          .describe('Custom headers to be added to the SIP INVITE.'),
        'from?': type('string').describe(
          'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
        ),
        'from_display_name?': type('string').describe(
          'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
        'sip_auth_password?': type('string').describe(
          'SIP Authentication password used for SIP challenges.',
        ),
        'sip_auth_username?': type('string').describe(
          'SIP Authentication username used for SIP challenges.',
        ),
        'target_leg_client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
        ),
        'time_limit_secs?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
        ),
        'timeout_secs?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
        ),
        to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
        'webhook_url?': type('string').describe(
          'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
        ),
        'webhook_url_method?': type("'POST' | 'GET'").describe(
          'HTTP request type used for `webhook_url`.',
        ),
      }),
    )
    .output(type({ 'data?': CallControlCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
