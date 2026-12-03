import { Hono } from 'hono'
import {
  postFinVoiceRegisterHandler,
  getFinVoiceCollectIdHandler,
  getFinVoiceExternalIdExternalIdHandler,
  getFinVoicePhoneNumberPhoneNumberHandler,
  getFinVoiceConversationConversationIdHandler,
} from '../routes'

export const finVoiceHandler = new Hono()
  .post(
    '/fin_voice/register',
    postFinVoiceRegisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fin_voice/collect/:id',
    getFinVoiceCollectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fin_voice/external_id/:external_id',
    getFinVoiceExternalIdExternalIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fin_voice/phone_number/:phone_number',
    getFinVoicePhoneNumberPhoneNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fin_voice/conversation/:conversation_id',
    getFinVoiceConversationConversationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
