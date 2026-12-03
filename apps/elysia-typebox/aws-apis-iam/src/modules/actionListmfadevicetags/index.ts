import { Elysia, t } from 'elysia'
import { ActionListmfadevicetagsModel } from './model'

export const actionListmfadevicetags = new Elysia()
  .get('/#Action=ListMFADeviceTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmfadevicetagsModel.GET_ListMFADeviceTagsQuery,
    headers: ActionListmfadevicetagsModel.GET_ListMFADeviceTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_ListMFADeviceTags',
    },
  })
  .post('/#Action=ListMFADeviceTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListmfadevicetagsModel.POST_ListMFADeviceTagsQuery,
    headers: ActionListmfadevicetagsModel.POST_ListMFADeviceTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_ListMFADeviceTags',
    },
  })
