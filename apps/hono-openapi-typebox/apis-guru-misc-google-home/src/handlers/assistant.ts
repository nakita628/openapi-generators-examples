import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  Example13Schema,
  Example17Schema,
  Example18Schema,
  Example19Schema,
  GetcurrentstateSchema,
  GetcurrentvaluesSchema,
  GetvolumeSchema,
  NightModesettingsRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const assistantHandler = new Hono()
  .post(
    '/assistant/a11y_mode',
    describeRoute({
      deprecated: false,
      description:
        "This controls Accessibility sounds. `hotword_enabled` is for 'Play start sound' and `endpoint_enabled` is for 'Play end sound'.  \nSending an empty-body POST request returns the current values.  \nEither of the fields or both can be sent and new values will be saved.",
      operationId: 'Accessibility',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { endpoint_enabled: false, hotword_enabled: false },
              schema: resolver(toStandardSchemaV1(GetcurrentvaluesSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Accessibility',
      tags: ['Assistant'],
    }),
    validator('json', toStandardSchemaV1(AccessibilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assistant/alarms',
    describeRoute({
      deprecated: false,
      description:
        'This gives a list of all active alarms and timers.\n\nBoth alarms and timers have `id`s which can be used to delete them. (There is no known way of creating/deleting yet). The value of `status` have different meanings for alarms and timers (given below).\n\nAlarms have `date_pattern` and `time_pattern` with day, month, year, hour, minute, second. `fire_time` is the same in unix time (milliseconds, not seconds).  \n`status` is 1 for set up and 2 for ringing.\n\nTimers have `original_duration` is the original duration.  \n`status` is 1 for set up and 3 for ringing.',
      operationId: 'GetAlarmsandTimers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                alarm: [
                  {
                    date_pattern: { day: 15, month: 1, year: 2018 },
                    fire_time: 1515995400000,
                    id: 'alarm/xxx',
                    status: 1,
                    time_pattern: { hour: 6, minute: 50, second: 0 },
                  },
                ],
                timer: [
                  {
                    fire_time: 1516176765589,
                    id: 'timer/xxx',
                    original_duration: 20000,
                    status: 1,
                  },
                ],
              },
              schema: resolver(toStandardSchemaV1(Example18Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Alarms and Timers',
      tags: ['Assistant'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/alarms/delete',
    describeRoute({
      deprecated: false,
      description:
        'This deletes alarms and timers by their id.\n\n`ids` is a list of ids to be deleted. Sending invalid id still returns a 200 OK. The `/` in the ids have to be escaped like `\\/`.',
      operationId: 'DeleteAlarmsandTimers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { success: true },
              schema: resolver(toStandardSchemaV1(Example19Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Delete Alarms and Timers',
      tags: ['Assistant'],
    }),
    validator('json', toStandardSchemaV1(DeleteAlarmsandTimersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/alarms/volume',
    describeRoute({
      deprecated: false,
      description:
        'This gets and sets alarms and timers volume.  \n**Note:** This is not the same as normal volume.\n\nVolume is a float number in [0, 1] where 0 is minimum and 1 is maximum.  \nSending an empty body gets the volume. Sending `volume` sets the volume.',
      operationId: 'AlarmVolume',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { volume: 1 },
              schema: resolver(toStandardSchemaV1(GetvolumeSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Alarm Volume',
      tags: ['Assistant'],
    }),
    validator('json', toStandardSchemaV1(AlarmVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/check_ready_status',
    describeRoute({
      deprecated: false,
      description:
        '**Update:** This seems to have changed now and is no longer possible. The error is also new.\n\nSetting `play_ready_message` to true plays a welcome message on the device saying "Hi, I\'m your Google Assistant. I\'m here to help. To learn a few things you can do, continue in the Google Home app."',
      operationId: 'CheckReadyStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                can_enroll: true,
                enrollment_state: 0,
                error_code: 0,
                ready: false,
                retryable: true,
              },
              schema: resolver(toStandardSchemaV1(Example13Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Check Ready Status',
      tags: ['Device Info'],
    }),
    validator('json', toStandardSchemaV1(CheckReadyStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/notifications',
    describeRoute({
      deprecated: false,
      description:
        'This is for the Do Not Disturb option. Sending an empty-body POST returns the current value. Sending a new value changes it.',
      operationId: 'DoNotDisturb',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { notifications_enabled: true },
              schema: resolver(toStandardSchemaV1(GetcurrentstateSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Do Not Disturb',
      tags: ['Assistant'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/set_night_mode_params',
    describeRoute({
      deprecated: false,
      description:
        'This sets night mode options.  \nTo view currently set values, use /setup/eureka_info.  \nIf `enabled` is set to false, night mode is disabled and the other values do not matter.  \n`led_brightness` and `volume` refer to the maximum LED Brightness and Volume that is set during night mode.  \n`demo_to_user` is always set to `true` so change in values will be visible in realtime (like brightness).  \n`windows`: A combination of `length_hours` and `start_hour` is used to define start and end times for night mode. In this example, night mode starts at 10 PM (22) and ends at 6 AM (8 hours later). `windows.days` is an array of days of week when night mode will be enabled. Example: 0->Sunday, 1-> Monday, ..., 6->Saturday.',
      operationId: 'NightModesettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                do_not_disturb: true,
                enabled: false,
                led_brightness: 0.44999998807907104,
                volume: 0.46000000834465027,
                windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
              },
              schema: resolver(toStandardSchemaV1(Example17Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Night Mode settings',
      tags: ['Device Settings'],
    }),
    validator('json', toStandardSchemaV1(NightModesettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
