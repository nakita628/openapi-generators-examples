import { Elysia } from 'elysia'
import {
  StartTalkRequestSchema,
  StartTalkResponseSchema,
  StopTalkResponseSchema,
  LanguageSchema,
  StyleSchema,
  UuidSchema,
  VoiceNameSchema,
} from '../../components/schemas'
import { TalkModel } from './model'

export const talk = new Elysia()
  .model({
    StartTalkRequest: StartTalkRequestSchema,
    StartTalkResponse: StartTalkResponseSchema,
    StopTalkResponse: StopTalkResponseSchema,
    Language: LanguageSchema,
    Style: StyleSchema,
    Uuid: UuidSchema,
    VoiceName: VoiceNameSchema,
  })
  .put('/:uuid/talk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TalkModel.startTalkParams,
    body: 'StartTalkRequest',
    response: { 200: 'StartTalkResponse' },
    detail: {
      tags: ['Play TTS'],
      summary: 'Play text to speech into a call',
      description: 'Play text to speech into a call',
      operationId: 'startTalk',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:uuid/talk', ({ params }) => { throw new Error('Not implemented') }, {
    params: TalkModel.stopTalkParams,
    response: { 200: 'StopTalkResponse' },
    detail: {
      tags: ['Play TTS'],
      summary: 'Stop text to speech in a call',
      description: 'Stop text to speech in a call',
      operationId: 'stopTalk',
      security: [{ bearerAuth: [] }],
    },
  })
