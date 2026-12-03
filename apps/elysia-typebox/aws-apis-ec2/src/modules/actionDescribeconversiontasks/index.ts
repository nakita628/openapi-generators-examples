import { Elysia, t } from 'elysia'
import { ActionDescribeconversiontasksModel } from './model'

export const actionDescribeconversiontasks = new Elysia()
  .get('/#Action=DescribeConversionTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconversiontasksModel.GET_DescribeConversionTasksQuery,
    headers: ActionDescribeconversiontasksModel.GET_DescribeConversionTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified conversion tasks or all your conversion tasks. For more information, see the <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/">VM Import/Export User Guide</a>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      operationId: 'GET_DescribeConversionTasks',
    },
  })
  .post('/#Action=DescribeConversionTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeconversiontasksModel.POST_DescribeConversionTasksQuery,
    headers: ActionDescribeconversiontasksModel.POST_DescribeConversionTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified conversion tasks or all your conversion tasks. For more information, see the <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/">VM Import/Export User Guide</a>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      operationId: 'POST_DescribeConversionTasks',
    },
  })
