import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeinstanceeventwindowsModel } from './model'

export const actionDescribeinstanceeventwindows = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeInstanceEventWindows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstanceeventwindowsModel.GET_DescribeInstanceEventWindowsQuery,
    headers: ActionDescribeinstanceeventwindowsModel.GET_DescribeInstanceEventWindowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified event windows or all event windows.</p> <p>If you specify event window IDs, the output includes information for only the specified event windows. If you specify filters, the output includes information for only those event windows that meet the filter criteria. If you do not specify event windows IDs or filters, the output includes information for all event windows, which can affect performance. We recommend that you use pagination to ensure that the operation returns quickly and successfully. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeInstanceEventWindows',
    },
  })
  .post('/#Action=DescribeInstanceEventWindows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstanceeventwindowsModel.POST_DescribeInstanceEventWindowsQuery,
    headers: ActionDescribeinstanceeventwindowsModel.POST_DescribeInstanceEventWindowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified event windows or all event windows.</p> <p>If you specify event window IDs, the output includes information for only the specified event windows. If you specify filters, the output includes information for only those event windows that meet the filter criteria. If you do not specify event windows IDs or filters, the output includes information for all event windows, which can affect performance. We recommend that you use pagination to ensure that the operation returns quickly and successfully. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeInstanceEventWindows',
    },
  })
