import { Hono } from 'hono'
import { postExportChatInviteLinkHandler } from '../routes'

export const exportChatInviteLinkHandler = new Hono().post(
  '/exportChatInviteLink',
  postExportChatInviteLinkHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
