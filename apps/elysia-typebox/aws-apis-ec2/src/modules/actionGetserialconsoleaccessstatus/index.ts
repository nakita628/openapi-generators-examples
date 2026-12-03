import { Elysia, t } from 'elysia'
import { ActionGetserialconsoleaccessstatusModel } from './model'

export const actionGetserialconsoleaccessstatus = new Elysia()
  .get('/#Action=GetSerialConsoleAccessStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetserialconsoleaccessstatusModel.GET_GetSerialConsoleAccessStatusQuery,
    headers: ActionGetserialconsoleaccessstatusModel.GET_GetSerialConsoleAccessStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the access status of your account to the EC2 serial console of all instances. By default, access to the EC2 serial console is disabled for your account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html#serial-console-account-access">Manage account access to the EC2 serial console</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_GetSerialConsoleAccessStatus',
    },
  })
  .post('/#Action=GetSerialConsoleAccessStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetserialconsoleaccessstatusModel.POST_GetSerialConsoleAccessStatusQuery,
    headers: ActionGetserialconsoleaccessstatusModel.POST_GetSerialConsoleAccessStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves the access status of your account to the EC2 serial console of all instances. By default, access to the EC2 serial console is disabled for your account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html#serial-console-account-access">Manage account access to the EC2 serial console</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_GetSerialConsoleAccessStatus',
    },
  })
