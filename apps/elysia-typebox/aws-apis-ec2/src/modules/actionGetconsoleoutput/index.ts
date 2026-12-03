import { Elysia, t } from 'elysia'
import { ActionGetconsoleoutputModel } from './model'

export const actionGetconsoleoutput = new Elysia()
  .get('/#Action=GetConsoleOutput', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetconsoleoutputModel.GET_GetConsoleOutputQuery,
    headers: ActionGetconsoleoutputModel.GET_GetConsoleOutputHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets the console output for the specified instance. For Linux instances, the instance console output displays the exact console output that would normally be displayed on a physical monitor attached to a computer. For Windows instances, the instance console output includes the last three system event log errors.</p> <p>By default, the console output returns buffered information that was posted shortly after an instance transition state (start, stop, reboot, or terminate). This information is available for at least one hour after the most recent post. Only the most recent 64 KB of console output is available.</p> <p>You can optionally retrieve the latest serial console output at any time during the instance lifecycle. This option is supported on instance types that use the Nitro hypervisor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-console.html#instance-console-console-output">Instance console output</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_GetConsoleOutput',
    },
  })
  .post('/#Action=GetConsoleOutput', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetconsoleoutputModel.POST_GetConsoleOutputQuery,
    headers: ActionGetconsoleoutputModel.POST_GetConsoleOutputHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets the console output for the specified instance. For Linux instances, the instance console output displays the exact console output that would normally be displayed on a physical monitor attached to a computer. For Windows instances, the instance console output includes the last three system event log errors.</p> <p>By default, the console output returns buffered information that was posted shortly after an instance transition state (start, stop, reboot, or terminate). This information is available for at least one hour after the most recent post. Only the most recent 64 KB of console output is available.</p> <p>You can optionally retrieve the latest serial console output at any time during the instance lifecycle. This option is supported on instance types that use the Nitro hypervisor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-console.html#instance-console-console-output">Instance console output</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_GetConsoleOutput',
    },
  })
