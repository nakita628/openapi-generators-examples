import { Elysia, t } from 'elysia'
import {
  HourSchema,
  InstanceEventWindowTimeRangeRequestSchema,
  WeekDaySchema,
} from '../../components/schemas'
import { ActionModifyinstanceeventwindowModel } from './model'

export const actionModifyinstanceeventwindow = new Elysia()
  .model({
    Hour: HourSchema,
    InstanceEventWindowTimeRangeRequest: InstanceEventWindowTimeRangeRequestSchema,
    WeekDay: WeekDaySchema,
  })
  .get('/#Action=ModifyInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstanceeventwindowModel.GET_ModifyInstanceEventWindowQuery,
    headers: ActionModifyinstanceeventwindowModel.GET_ModifyInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified event window.</p> <p>You can define either a set of time ranges or a cron expression when modifying the event window, but not both.</p> <p>To modify the targets associated with the event window, use the <a>AssociateInstanceEventWindow</a> and <a>DisassociateInstanceEventWindow</a> API.</p> <p>If Amazon Web Services has already scheduled an event, modifying an event window won\'t change the time of the scheduled event.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_ModifyInstanceEventWindow',
    },
  })
  .post('/#Action=ModifyInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstanceeventwindowModel.POST_ModifyInstanceEventWindowQuery,
    headers: ActionModifyinstanceeventwindowModel.POST_ModifyInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified event window.</p> <p>You can define either a set of time ranges or a cron expression when modifying the event window, but not both.</p> <p>To modify the targets associated with the event window, use the <a>AssociateInstanceEventWindow</a> and <a>DisassociateInstanceEventWindow</a> API.</p> <p>If Amazon Web Services has already scheduled an event, modifying an event window won\'t change the time of the scheduled event.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_ModifyInstanceEventWindow',
    },
  })
