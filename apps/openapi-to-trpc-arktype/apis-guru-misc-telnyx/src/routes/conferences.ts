import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConferenceCommandResultSchema,
  ConferenceSchema,
  CreateConferenceRequestSchema,
  LoopcountSchema,
  PaginationMetaSchema,
  ParticipantSchema,
} from '../components'

const t = initTRPC.create()

export const conferencesRouter = t.router({
  getConferences: t.procedure
    .input(
      type({
        'filter[name]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(ConferenceSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferences: t.procedure
    .input(CreateConferenceRequestSchema)
    .output(type({ 'data?': ConferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConferencesConferenceIdParticipants: t.procedure
    .input(
      type({
        conference_id: 'string',
        'filter[muted]?': 'boolean',
        'filter[on_hold]?': 'boolean',
        'filter[whispering]?': 'boolean',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(ParticipantSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConferencesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ConferenceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsDialParticipant: t.procedure
    .input(
      type({
        id: 'string',
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        from: type('string').describe(
          'The `from` number to be used as the caller id presented to the destination (`to` number).',
        ),
        'hold?': type('boolean').describe(
          'Whether the participant should be put on hold immediately after joining the conference.',
        ),
        'hold_audio_url?': type('string').describe(
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'hold_media_name?': type('string').describe(
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'mute?': type('boolean').describe(
          'Whether the participant should be muted immediately after joining the conference.',
        ),
        'start_conference_on_enter?': type('boolean').describe(
          'Whether the conference should be started after the participant joins the conference.',
        ),
        'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
        'whisper_call_control_ids?': type('string[]').describe(
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsHold: t.procedure
    .input(
      type({
        id: 'string',
        'audio_url?': type('string').describe(
          'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
        ),
        'call_control_ids?': type('string[]').describe(
          'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsJoin: t.procedure
    .input(
      type({
        id: 'string',
        'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
          'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
        ),
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        'end_conference_on_exit?': type('boolean').describe(
          'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
        ),
        'hold?': type('boolean').describe(
          'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
        ),
        'hold_audio_url?': type('string').describe(
          'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'hold_media_name?': type('string').describe(
          'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
        ),
        'mute?': type('boolean').describe(
          'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
        ),
        'soft_end_conference_on_exit?': type('boolean').describe(
          'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
        ),
        'start_conference_on_enter?': type('boolean').describe(
          'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
        ),
        'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
          'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        'whisper_call_control_ids?': type('string[]').describe(
          'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsLeave: t.procedure
    .input(
      type({
        id: 'string',
        'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
          'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
        ),
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsMute: t.procedure
    .input(
      type({
        id: 'string',
        'call_control_ids?': type('string[]').describe(
          'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsPlay: t.procedure
    .input(
      type({
        id: 'string',
        'audio_url?': type('string').describe(
          'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
        ),
        'call_control_ids?': type('string[]').describe(
          'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
        ),
        'loop?': LoopcountSchema.describe(
          'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
        ),
        'media_name?': type('string').describe(
          'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsRecordStart: t.procedure
    .input(
      type({
        id: 'string',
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
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsRecordStop: t.procedure
    .input(
      type({
        id: 'string',
        'client_state?': type('string').describe(
          'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsSpeak: t.procedure
    .input(
      type({
        id: 'string',
        'call_control_ids?': type('string[]').describe(
          'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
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
          .describe('The language used to speak the text.'),
        payload: type('string').describe(
          'The text or SSML to be converted into speech. There is a 5,000 character limit.',
        ),
        'payload_type?': type("'text' | 'ssml'").describe(
          'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
        ),
        voice: type("'male' | 'female'").describe(
          'The gender of the voice used to speak the text.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsStop: t.procedure
    .input(
      type({
        id: 'string',
        'call_control_ids?': type('string[]').describe(
          'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUnhold: t.procedure
    .input(
      type({
        id: 'string',
        call_control_ids: type('string[]').describe(
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUnmute: t.procedure
    .input(
      type({
        id: 'string',
        'call_control_ids?': type('string[]').describe(
          'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUpdate: t.procedure
    .input(
      type({
        id: 'string',
        call_control_id: type('string').describe(
          'Unique identifier and token for controlling the call',
        ),
        'command_id?': type('string').describe(
          'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
        ),
        supervisor_role: type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
          'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
        ),
        'whisper_call_control_ids?': type('string[]').describe(
          'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
        ),
      }),
    )
    .output(type({ 'data?': ConferenceCommandResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
