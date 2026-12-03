import { Elysia } from 'elysia'
import {
  AccessibilityRequestSchema,
  AlarmSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DatePatternSchema,
  DeleteAlarmsandTimersRequestSchema,
  Example13Schema,
  Example17Schema,
  Example18Schema,
  Example19Schema,
  GetcurrentstateSchema,
  GetcurrentvaluesSchema,
  GetvolumeSchema,
  NightModesettingsRequestSchema,
  TimePatternSchema,
  TimerSchema,
  WindowSchema,
  Window2Schema,
} from '../../components/schemas'
import { AssistantModel } from './model'

export const assistant = new Elysia()
  .model({
    AccessibilityRequest: AccessibilityRequestSchema,
    Alarm: AlarmSchema,
    AlarmVolumeRequest: AlarmVolumeRequestSchema,
    CheckReadyStatusRequest: CheckReadyStatusRequestSchema,
    DatePattern: DatePatternSchema,
    DeleteAlarmsandTimersRequest: DeleteAlarmsandTimersRequestSchema,
    Example13: Example13Schema,
    Example17: Example17Schema,
    Example18: Example18Schema,
    Example19: Example19Schema,
    Getcurrentstate: GetcurrentstateSchema,
    Getcurrentvalues: GetcurrentvaluesSchema,
    Getvolume: GetvolumeSchema,
    NightModesettingsRequest: NightModesettingsRequestSchema,
    TimePattern: TimePatternSchema,
    Timer: TimerSchema,
    Window: WindowSchema,
    Window2: Window2Schema,
  })
  .post('/assistant/a11y_mode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessibilityRequest',
    response: { 200: 'Getcurrentvalues' },
    detail: {
      tags: ['Assistant'],
      summary: 'Accessibility',
      description:
        "This controls Accessibility sounds. `hotword_enabled` is for 'Play start sound' and `endpoint_enabled` is for 'Play end sound'.  \nSending an empty-body POST request returns the current values.  \nEither of the fields or both can be sent and new values will be saved.",
      operationId: 'Accessibility',
    },
  })
  .get('/assistant/alarms', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Example18' },
    detail: {
      tags: ['Assistant'],
      summary: 'Get Alarms and Timers',
      description:
        'This gives a list of all active alarms and timers.\n\nBoth alarms and timers have `id`s which can be used to delete them. (There is no known way of creating/deleting yet). The value of `status` have different meanings for alarms and timers (given below).\n\nAlarms have `date_pattern` and `time_pattern` with day, month, year, hour, minute, second. `fire_time` is the same in unix time (milliseconds, not seconds).  \n`status` is 1 for set up and 2 for ringing.\n\nTimers have `original_duration` is the original duration.  \n`status` is 1 for set up and 3 for ringing.',
      operationId: 'GetAlarmsandTimers',
    },
  })
  .post('/assistant/alarms/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteAlarmsandTimersRequest',
    response: { 200: 'Example19' },
    detail: {
      tags: ['Assistant'],
      summary: 'Delete Alarms and Timers',
      description:
        'This deletes alarms and timers by their id.\n\n`ids` is a list of ids to be deleted. Sending invalid id still returns a 200 OK. The `/` in the ids have to be escaped like `\\/`.',
      operationId: 'DeleteAlarmsandTimers',
    },
  })
  .post('/assistant/alarms/volume', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlarmVolumeRequest',
    response: { 200: 'Getvolume' },
    detail: {
      tags: ['Assistant'],
      summary: 'Alarm Volume',
      description:
        'This gets and sets alarms and timers volume.  \n**Note:** This is not the same as normal volume.\n\nVolume is a float number in [0, 1] where 0 is minimum and 1 is maximum.  \nSending an empty body gets the volume. Sending `volume` sets the volume.',
      operationId: 'AlarmVolume',
    },
  })
  .post('/assistant/check_ready_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckReadyStatusRequest',
    response: { 200: 'Example13' },
    detail: {
      tags: ['Device Info'],
      summary: 'Check Ready Status',
      description:
        '**Update:** This seems to have changed now and is no longer possible. The error is also new.\n\nSetting `play_ready_message` to true plays a welcome message on the device saying "Hi, I\'m your Google Assistant. I\'m here to help. To learn a few things you can do, continue in the Google Home app."',
      operationId: 'CheckReadyStatus',
    },
  })
  .post('/assistant/notifications', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AssistantModel.DoNotDisturbHeaders,
    response: { 200: 'Getcurrentstate' },
    detail: {
      tags: ['Assistant'],
      summary: 'Do Not Disturb',
      description:
        'This is for the Do Not Disturb option. Sending an empty-body POST returns the current value. Sending a new value changes it.',
      operationId: 'DoNotDisturb',
    },
  })
  .post('/assistant/set_night_mode_params', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NightModesettingsRequest',
    response: { 200: 'Example17' },
    detail: {
      tags: ['Device Settings'],
      summary: 'Night Mode settings',
      description:
        'This sets night mode options.  \nTo view currently set values, use /setup/eureka_info.  \nIf `enabled` is set to false, night mode is disabled and the other values do not matter.  \n`led_brightness` and `volume` refer to the maximum LED Brightness and Volume that is set during night mode.  \n`demo_to_user` is always set to `true` so change in values will be visible in realtime (like brightness).  \n`windows`: A combination of `length_hours` and `start_hour` is used to define start and end times for night mode. In this example, night mode starts at 10 PM (22) and ends at 6 AM (8 hours later). `windows.days` is an array of days of week when night mode will be enabled. Example: 0->Sunday, 1-> Monday, ..., 6->Saturday.',
      operationId: 'NightModesettings',
    },
  })
