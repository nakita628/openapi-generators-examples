import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribereplacerootvolumetasksModel } from './model'

export const actionDescribereplacerootvolumetasks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeReplaceRootVolumeTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereplacerootvolumetasksModel.GET_DescribeReplaceRootVolumeTasksQuery,
    headers: ActionDescribereplacerootvolumetasksModel.GET_DescribeReplaceRootVolumeTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes a root volume replacement task. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html">Replace a root volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      operationId: 'GET_DescribeReplaceRootVolumeTasks',
    },
  })
  .post('/#Action=DescribeReplaceRootVolumeTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereplacerootvolumetasksModel.POST_DescribeReplaceRootVolumeTasksQuery,
    headers: ActionDescribereplacerootvolumetasksModel.POST_DescribeReplaceRootVolumeTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes a root volume replacement task. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html">Replace a root volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      operationId: 'POST_DescribeReplaceRootVolumeTasks',
    },
  })
