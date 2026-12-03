import { Elysia, t } from 'elysia'
import { ActionSuspendprocessesModel } from './model'

export const actionSuspendprocesses = new Elysia()
  .get('/#Action=SuspendProcesses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSuspendprocessesModel.GET_SuspendProcessesQuery,
    headers: ActionSuspendprocessesModel.GET_SuspendProcessesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Suspends the specified auto scaling processes, or all processes, for the specified Auto Scaling group.</p> <p>If you suspend either the <code>Launch</code> or <code>Terminate</code> process types, it can prevent other process types from functioning properly. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html">Suspending and resuming scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>To resume processes that have been suspended, call the <a>ResumeProcesses</a> API.</p>',
      operationId: 'GET_SuspendProcesses',
    },
  })
  .post('/#Action=SuspendProcesses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSuspendprocessesModel.POST_SuspendProcessesQuery,
    headers: ActionSuspendprocessesModel.POST_SuspendProcessesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Suspends the specified auto scaling processes, or all processes, for the specified Auto Scaling group.</p> <p>If you suspend either the <code>Launch</code> or <code>Terminate</code> process types, it can prevent other process types from functioning properly. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html">Suspending and resuming scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>To resume processes that have been suspended, call the <a>ResumeProcesses</a> API.</p>',
      operationId: 'POST_SuspendProcesses',
    },
  })
