import { Hono } from 'hono'
import {
  getOutboundVoiceProfilesHandler,
  postOutboundVoiceProfilesHandler,
  getOutboundVoiceProfilesIdHandler,
  deleteOutboundVoiceProfilesIdHandler,
  patchOutboundVoiceProfilesIdHandler,
} from '../routes'

export const outboundVoiceProfilesHandler = new Hono()
  .get(
    '/outbound_voice_profiles',
    getOutboundVoiceProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/outbound_voice_profiles',
    postOutboundVoiceProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outbound_voice_profiles/:id',
    getOutboundVoiceProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/outbound_voice_profiles/:id',
    deleteOutboundVoiceProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/outbound_voice_profiles/:id',
    patchOutboundVoiceProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
