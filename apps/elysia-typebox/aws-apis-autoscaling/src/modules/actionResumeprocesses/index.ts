import { Elysia, t } from 'elysia'
import { ActionResumeprocessesModel } from './model'

export const actionResumeprocesses = new Elysia()
  .get('/#Action=ResumeProcesses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResumeprocessesModel.GET_ResumeProcessesQuery,
    headers: ActionResumeprocessesModel.GET_ResumeProcessesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resumes the specified suspended auto scaling processes, or all suspended process, for the specified Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html">Suspending and resuming scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_ResumeProcesses',
    },
  })
  .post('/#Action=ResumeProcesses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResumeprocessesModel.POST_ResumeProcessesQuery,
    headers: ActionResumeprocessesModel.POST_ResumeProcessesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resumes the specified suspended auto scaling processes, or all suspended process, for the specified Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html">Suspending and resuming scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_ResumeProcesses',
    },
  })
