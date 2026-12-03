import { Elysia, t } from 'elysia'
import { ActionEnableserialconsoleaccessModel } from './model'

export const actionEnableserialconsoleaccess = new Elysia()
  .get('/#Action=EnableSerialConsoleAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableserialconsoleaccessModel.GET_EnableSerialConsoleAccessQuery,
    headers: ActionEnableserialconsoleaccessModel.GET_EnableSerialConsoleAccessHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html#serial-console-account-access">Manage account access to the EC2 serial console</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_EnableSerialConsoleAccess',
    },
  })
  .post('/#Action=EnableSerialConsoleAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableserialconsoleaccessModel.POST_EnableSerialConsoleAccessQuery,
    headers: ActionEnableserialconsoleaccessModel.POST_EnableSerialConsoleAccessHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables access to the EC2 serial console of all instances for your account. By default, access to the EC2 serial console is disabled for your account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html#serial-console-account-access">Manage account access to the EC2 serial console</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_EnableSerialConsoleAccess',
    },
  })
