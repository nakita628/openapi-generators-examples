import { Elysia, t } from 'elysia'
import {
  DedicatedHostIdSchema,
  DedicatedHostIdListSchema,
  InstanceIdSchema,
  InstanceIdListSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { ActionAssociateinstanceeventwindowModel } from './model'

export const actionAssociateinstanceeventwindow = new Elysia()
  .model({
    DedicatedHostId: DedicatedHostIdSchema,
    DedicatedHostIdList: DedicatedHostIdListSchema,
    InstanceId: InstanceIdSchema,
    InstanceIdList: InstanceIdListSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .get('/#Action=AssociateInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateinstanceeventwindowModel.GET_AssociateInstanceEventWindowQuery,
    headers: ActionAssociateinstanceeventwindowModel.GET_AssociateInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_AssociateInstanceEventWindow',
    },
  })
  .post('/#Action=AssociateInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateinstanceeventwindowModel.POST_AssociateInstanceEventWindowQuery,
    headers: ActionAssociateinstanceeventwindowModel.POST_AssociateInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates one or more targets with an event window. Only one type of target (instance IDs, Dedicated Host IDs, or tags) can be specified with an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_AssociateInstanceEventWindow',
    },
  })
