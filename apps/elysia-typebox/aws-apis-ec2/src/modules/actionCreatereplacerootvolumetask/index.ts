import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatereplacerootvolumetaskModel } from './model'

export const actionCreatereplacerootvolumetask = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateReplaceRootVolumeTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereplacerootvolumetaskModel.GET_CreateReplaceRootVolumeTaskQuery,
    headers: ActionCreatereplacerootvolumetaskModel.GET_CreateReplaceRootVolumeTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Replaces the EBS-backed root volume for a <code>running</code> instance with a new volume that is restored to the original root volume\'s launch state, that is restored to a specific snapshot taken from the original root volume, or that is restored from an AMI that has the same key characteristics as that of the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html">Replace a root volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_CreateReplaceRootVolumeTask',
    },
  })
  .post('/#Action=CreateReplaceRootVolumeTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereplacerootvolumetaskModel.POST_CreateReplaceRootVolumeTaskQuery,
    headers: ActionCreatereplacerootvolumetaskModel.POST_CreateReplaceRootVolumeTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Replaces the EBS-backed root volume for a <code>running</code> instance with a new volume that is restored to the original root volume\'s launch state, that is restored to a specific snapshot taken from the original root volume, or that is restored from an AMI that has the same key characteristics as that of the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html">Replace a root volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_CreateReplaceRootVolumeTask',
    },
  })
