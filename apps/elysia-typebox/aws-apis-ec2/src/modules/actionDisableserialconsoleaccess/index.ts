import { Elysia, t } from 'elysia'
import { ActionDisableserialconsoleaccessModel } from './model'

export const actionDisableserialconsoleaccess = new Elysia()
  .get('/#Action=DisableSerialConsoleAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableserialconsoleaccessModel.GET_DisableSerialConsoleAccessQuery,
    headers: ActionDisableserialconsoleaccessModel.GET_DisableSerialConsoleAccessHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html#serial-console-account-access">Manage account access to the EC2 serial console</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_DisableSerialConsoleAccess',
    },
  })
  .post('/#Action=DisableSerialConsoleAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableserialconsoleaccessModel.POST_DisableSerialConsoleAccessQuery,
    headers: ActionDisableserialconsoleaccessModel.POST_DisableSerialConsoleAccessHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html#serial-console-account-access">Manage account access to the EC2 serial console</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_DisableSerialConsoleAccess',
    },
  })
