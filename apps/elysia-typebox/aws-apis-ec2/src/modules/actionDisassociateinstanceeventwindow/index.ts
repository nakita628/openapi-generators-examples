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
import { ActionDisassociateinstanceeventwindowModel } from './model'

export const actionDisassociateinstanceeventwindow = new Elysia()
  .model({
    DedicatedHostId: DedicatedHostIdSchema,
    DedicatedHostIdList: DedicatedHostIdListSchema,
    InstanceId: InstanceIdSchema,
    InstanceIdList: InstanceIdListSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .get('/#Action=DisassociateInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateinstanceeventwindowModel.GET_DisassociateInstanceEventWindowQuery,
    headers: ActionDisassociateinstanceeventwindowModel.GET_DisassociateInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates one or more targets from an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DisassociateInstanceEventWindow',
    },
  })
  .post('/#Action=DisassociateInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateinstanceeventwindowModel.POST_DisassociateInstanceEventWindowQuery,
    headers: ActionDisassociateinstanceeventwindowModel.POST_DisassociateInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates one or more targets from an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DisassociateInstanceEventWindow',
    },
  })
