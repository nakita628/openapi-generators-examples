import { Elysia, t } from 'elysia'
import {
  HourSchema,
  InstanceEventWindowTimeRangeRequestSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  WeekDaySchema,
} from '../../components/schemas'
import { ActionCreateinstanceeventwindowModel } from './model'

export const actionCreateinstanceeventwindow = new Elysia()
  .model({
    Hour: HourSchema,
    InstanceEventWindowTimeRangeRequest: InstanceEventWindowTimeRangeRequestSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    WeekDay: WeekDaySchema,
  })
  .get('/#Action=CreateInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateinstanceeventwindowModel.GET_CreateInstanceEventWindowQuery,
    headers: ActionCreateinstanceeventwindowModel.GET_CreateInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an event window in which scheduled events for the associated Amazon EC2 instances can run.</p> <p>You can define either a set of time ranges or a cron expression when creating the event window, but not both. All event window times are in UTC.</p> <p>You can create up to 200 event windows per Amazon Web Services Region.</p> <p>When you create the event window, targets (instance IDs, Dedicated Host IDs, or tags) are not yet associated with it. To ensure that the event window can be used, you must associate one or more targets with it by using the <a>AssociateInstanceEventWindow</a> API.</p> <important> <p>Event windows are applicable only for scheduled events that stop, reboot, or terminate instances.</p> <p>Event windows are <i>not</i> applicable for:</p> <ul> <li> <p>Expedited scheduled events and network maintenance events. </p> </li> <li> <p>Unscheduled maintenance such as AutoRecovery and unplanned reboots.</p> </li> </ul> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_CreateInstanceEventWindow',
    },
  })
  .post('/#Action=CreateInstanceEventWindow', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateinstanceeventwindowModel.POST_CreateInstanceEventWindowQuery,
    headers: ActionCreateinstanceeventwindowModel.POST_CreateInstanceEventWindowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an event window in which scheduled events for the associated Amazon EC2 instances can run.</p> <p>You can define either a set of time ranges or a cron expression when creating the event window, but not both. All event window times are in UTC.</p> <p>You can create up to 200 event windows per Amazon Web Services Region.</p> <p>When you create the event window, targets (instance IDs, Dedicated Host IDs, or tags) are not yet associated with it. To ensure that the event window can be used, you must associate one or more targets with it by using the <a>AssociateInstanceEventWindow</a> API.</p> <important> <p>Event windows are applicable only for scheduled events that stop, reboot, or terminate instances.</p> <p>Event windows are <i>not</i> applicable for:</p> <ul> <li> <p>Expedited scheduled events and network maintenance events. </p> </li> <li> <p>Unscheduled maintenance such as AutoRecovery and unplanned reboots.</p> </li> </ul> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_CreateInstanceEventWindow',
    },
  })
