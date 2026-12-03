import { Hono } from 'hono'
import {
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbersHandler,
  getVoiceConnectorGroupsHandler,
  postVoiceConnectorGroupsHandler,
  getVoiceConnectorGroupsVoiceConnectorGroupIdHandler,
  putVoiceConnectorGroupsVoiceConnectorGroupIdHandler,
  deleteVoiceConnectorGroupsVoiceConnectorGroupIdHandler,
  postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbersHandler,
} from '../routes'

export const voiceConnectorGroupsHandler = new Hono()
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=associate-phone-numbers',
    postVoiceConnectorGroupsVoiceConnectorGroupIdOperationAssociatePhoneNumbersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connector-groups',
    getVoiceConnectorGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice-connector-groups',
    postVoiceConnectorGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice-connector-groups/:voiceConnectorGroupId',
    getVoiceConnectorGroupsVoiceConnectorGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/voice-connector-groups/:voiceConnectorGroupId',
    putVoiceConnectorGroupsVoiceConnectorGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/voice-connector-groups/:voiceConnectorGroupId',
    deleteVoiceConnectorGroupsVoiceConnectorGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice-connector-groups/:voiceConnectorGroupId#operation=disassociate-phone-numbers',
    postVoiceConnectorGroupsVoiceConnectorGroupIdOperationDisassociatePhoneNumbersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
