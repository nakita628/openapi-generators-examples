import { Elysia } from 'elysia'
import { ErrorSchemaSchema } from '../../components/schemas'
import { ReauthenticateModel } from './model'

export const reauthenticate = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema })
  .post('/reauthenticate', () => { throw new Error('Not implemented') }, {
    response: {
      200: ReauthenticateModel.postReauthenticateResponse200,
      400: 'ErrorSchema',
      429: ReauthenticateModel.postReauthenticateResponse429,
    },
    detail: {
      tags: ['user'],
      summary:
        'Reauthenticates the possession of an email or phone number for the purpose of password change.',
      description:
        "For a password to be changed on a user account, the user's email or phone number needs to be confirmed before they are allowed to set a new password. This requirement is configurable. This API sends a confirmation email or SMS message. A nonce in this message can be provided in `PUT /user` to change the password on the account.\n",
      operationId: 'postReauthenticate',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
