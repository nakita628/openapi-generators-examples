import { Elysia, t } from 'elysia'
import { ActionEnableimagedeprecationModel } from './model'

export const actionEnableimagedeprecation = new Elysia()
  .get('/#Action=EnableImageDeprecation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableimagedeprecationModel.GET_EnableImageDeprecationQuery,
    headers: ActionEnableimagedeprecationModel.GET_EnableImageDeprecationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables deprecation of the specified AMI at the specified date and time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_EnableImageDeprecation',
    },
  })
  .post('/#Action=EnableImageDeprecation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableimagedeprecationModel.POST_EnableImageDeprecationQuery,
    headers: ActionEnableimagedeprecationModel.POST_EnableImageDeprecationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables deprecation of the specified AMI at the specified date and time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_EnableImageDeprecation',
    },
  })
