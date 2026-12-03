import { Elysia, t } from 'elysia'
import { ActionDisableimagedeprecationModel } from './model'

export const actionDisableimagedeprecation = new Elysia()
  .get('/#Action=DisableImageDeprecation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableimagedeprecationModel.GET_DisableImageDeprecationQuery,
    headers: ActionDisableimagedeprecationModel.GET_DisableImageDeprecationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels the deprecation of the specified AMI.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DisableImageDeprecation',
    },
  })
  .post('/#Action=DisableImageDeprecation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableimagedeprecationModel.POST_DisableImageDeprecationQuery,
    headers: ActionDisableimagedeprecationModel.POST_DisableImageDeprecationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels the deprecation of the specified AMI.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html">Deprecate an AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DisableImageDeprecation',
    },
  })
