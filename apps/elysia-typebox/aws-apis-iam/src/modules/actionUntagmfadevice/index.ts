import { Elysia, t } from 'elysia'
import { ActionUntagmfadeviceModel } from './model'

export const actionUntagmfadevice = new Elysia()
  .get('/#Action=UntagMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagmfadeviceModel.GET_UntagMFADeviceQuery,
    headers: ActionUntagmfadeviceModel.GET_UntagMFADeviceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_UntagMFADevice',
    },
  })
  .post('/#Action=UntagMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagmfadeviceModel.POST_UntagMFADeviceQuery,
    headers: ActionUntagmfadeviceModel.POST_UntagMFADeviceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_UntagMFADevice',
    },
  })
