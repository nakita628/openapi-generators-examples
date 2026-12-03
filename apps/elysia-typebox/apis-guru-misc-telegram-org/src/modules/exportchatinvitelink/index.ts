import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { ExportchatinvitelinkModel } from './model'

export const exportchatinvitelink = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/exportChatInviteLink', ({ body }) => { throw new Error('Not implemented') }, {
    body: ExportchatinvitelinkModel.postExportChatInviteLinkBody,
    response: {
      200: ExportchatinvitelinkModel.postExportChatInviteLinkResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to generate a new invite link for a chat; any previously generated link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns the new invite link as *String* on success.',
      operationId: 'postExportChatInviteLink',
    },
  })
