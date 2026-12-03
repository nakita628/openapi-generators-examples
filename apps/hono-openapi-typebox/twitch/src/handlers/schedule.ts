import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetChannelStreamScheduleResponseSchema,
  CreateChannelStreamScheduleSegmentBodySchema,
  CreateChannelStreamScheduleSegmentResponseSchema,
  UpdateChannelStreamScheduleSegmentBodySchema,
  UpdateChannelStreamScheduleSegmentResponseSchema,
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

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    describeRoute({
      summary: 'Gets the broadcaster’s streaming schedule.',
      description:
        'Gets the broadcaster’s streaming schedule. You can get the entire schedule or specific segments of the schedule. [Learn More](https://help.twitch.tv/s/article/channel-page-setup#Schedule)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      tags: ['Schedule'],
      externalDocs: {
        description: 'Get Channel Stream Schedule',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-stream-schedule',
      },
      operationId: 'get-channel-stream-schedule',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s streaming schedule.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetChannelStreamScheduleResponseSchema)),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the specified broadcaster’s streaming schedule.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/schedule?broadcaster_id=141981764' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
                  value: {
                    data: {
                      segments: [
                        {
                          id: 'eyJzZWdtZW50SUQiOiJlNGFjYzcyNC0zNzFmLTQwMmMtODFjYS0yM2FkYTc5NzU5ZDQiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyNn0=',
                          start_time: '2021-07-01T18:00:00Z',
                          end_time: '2021-07-01T19:00:00Z',
                          title: 'TwitchDev Monthly Update // July 1, 2021',
                          canceled_until: null,
                          category: { id: '509670', name: 'Science & Technology' },
                          is_recurring: false,
                        },
                      ],
                      broadcaster_id: '141981764',
                      broadcaster_name: 'TwitchDev',
                      broadcaster_login: 'twitchdev',
                      vacation: null,
                    },
                    pagination: {},
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The ID in the _id_ query parameter is not valid.\n* The format of the date and time in the _start\\_time_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The Authorization header is required and must specify a valid app access token or user access token.\n* The access token is not valid.\n* The ID in the Client-Id header must match the Client ID in the access token.',
        },
        '403': {
          description: '* Only partners and affiliates may add non-recurring broadcast segments.',
        },
        '404': { description: '* The broadcaster has not created a streaming schedule.' },
      },
      security: [{ twitch_auth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          id: Type.Optional(Type.Array(Type.String())),
          start_time: Type.Optional(Type.String({ format: 'date-time' })),
          utc_offset: Type.Optional(Type.String()),
          first: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/icalendar',
    describeRoute({
      summary: 'Gets the broadcaster’s streaming schedule as an iCalendar.',
      description:
        'Gets the broadcaster’s streaming schedule as an [iCalendar](https://datatracker.ietf.org/doc/html/rfc5545).\n\n__Authorization:__\n\nThe Client-Id and Authorization headers are not required.\n\n__Response Body:__\n\nThe response body contains the iCalendar data (see [RFC5545](https://datatracker.ietf.org/doc/html/rfc5545)).\n\nThe Content-Type response header is set to `text/calendar`.',
      tags: ['Schedule'],
      externalDocs: {
        description: 'Get Channel iCalendar',
        url: 'https://dev.twitch.tv/docs/api/reference#get-channel-icalendar',
      },
      operationId: 'get-channel-icalendar',
      responses: {
        '200': {
          description: 'Successfully retrieved the broadcaster’s schedule as an iCalendar.',
          content: {
            'text/calendar': {
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nGets the specified broadcaster’s streaming schedule as an iCalendar.\n\n```bash\ncurl -X GET 'https://api.twitch.tv/helix/schedule/icalendar?broadcaster_id=141981764'\n```",
                  value:
                    'BEGIN:VCALENDAR\nPRODID:-//twitch.tv//StreamSchedule//1.0\nVERSION:2.0\nCALSCALE:GREGORIAN\nREFRESH-INTERVAL;VALUE=DURATION:PT1H\nNAME:TwitchDev\nBEGIN:VEVENT\nUID:e4acc724-371f-402c-81ca-23ada79759d4\nDTSTAMP:20210323T040131Z\nDTSTART;TZID=/America/New_York:20210701T140000\nDTEND;TZID=/America/New_York:20210701T150000\nSUMMARY:TwitchDev Monthly Update // July 1, 2021\nDESCRIPTION:Science & Technology.\nCATEGORIES:Science & Technology\nEND:VEVENT\nEND:VCALENDAR%',
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.',
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/settings',
    describeRoute({
      summary: 'Updates the broadcaster’s schedule settings, such as scheduling a vacation.',
      description:
        'Updates the broadcaster’s schedule settings, such as scheduling a vacation.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      tags: ['Schedule'],
      externalDocs: {
        description: 'Update Channel Stream Schedule',
        url: 'https://dev.twitch.tv/docs/api/reference#update-channel-stream-schedule',
      },
      operationId: 'update-channel-stream-schedule',
      responses: {
        '204': {
          description:
            "Successfully updated the broadcaster’s schedule settings.\n\n__Examples__\n\n_Request:_\n\nSchedules the broadcaster’s vacation.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/schedule/settings?broadcaster_id=141981764&is_vacation_enabled=true&vacation_start_time=2021-05-16T00:00:00Z&vacation_end_time=2021-05-23T00:00:00Z&timezone=America/New_York' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The format of the string in _vacation\\_start\\_time_ is not valid.\n* The format of the string in _vacation\\_end\\_time_ is not valid.\n* The date in _vacation\\_end\\_time_ must be later than the date in _vacation\\_start\\_time_.',
        },
        '401': {
          description:
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:schedule** scope.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '404': { description: "* The broadcaster's schedule was not found." },
      },
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          broadcaster_id: Type.String(),
          is_vacation_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          vacation_start_time: Type.Optional(Type.String({ format: 'date-time' })),
          vacation_end_time: Type.Optional(Type.String({ format: 'date-time' })),
          timezone: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule/segment',
    describeRoute({
      summary: 'Adds a single or recurring broadcast to the broadcaster’s streaming schedule.',
      description:
        'Adds a single or recurring broadcast to the broadcaster’s streaming schedule. For information about scheduling broadcasts, see [Stream Schedule](https://help.twitch.tv/s/article/channel-page-setup#Schedule).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      tags: ['Schedule'],
      externalDocs: {
        description: 'Create Channel Stream Schedule Segment',
        url: 'https://dev.twitch.tv/docs/api/reference#create-channel-stream-schedule-segment',
      },
      operationId: 'create-channel-stream-schedule-segment',
      responses: {
        '200': {
          description: 'Successfully added the broadcast segment.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CreateChannelStreamScheduleSegmentResponseSchema),
              ),
              examples: {
                Example: {
                  description:
                    '_Request:_\n\nAdds a non-recurring broadcast to the broadcaster’s streaming schedule.\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/schedule/segment?broadcaster_id=141981764\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "start_time": "2021-07-01T18:00:00Z",\n  "timezone": "America/New_York",\n  "is_recurring": false,\n  "duration": "60",\n  "category_id": "509670",\n  "title": "TwitchDev Monthly Update // July 1, 2021"\n}\'\n```',
                  value: {
                    data: {
                      segments: [
                        {
                          id: 'eyJzZWdtZW50SUQiOiJlNGFjYzcyNC0zNzFmLTQwMmMtODFjYS0yM2FkYTc5NzU5ZDQiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyNn0=',
                          start_time: '2021-07-01T18:00:00Z',
                          end_time: '2021-07-01T19:00:00Z',
                          title: 'TwitchDev Monthly Update // July 1, 2021',
                          canceled_until: null,
                          category: { id: '509670', name: 'Science & Technology' },
                          is_recurring: false,
                        },
                      ],
                      broadcaster_id: '141981764',
                      broadcaster_name: 'TwitchDev',
                      broadcaster_login: 'twitchdev',
                      vacation: null,
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The format of the date and time in the `start_time` field is not valid.\n* The value in the `timezone` field is not valid.\n* The value in the `duration` field is not valid.\n* The ID in the `category_id` field is not valid.\n* The string in the `title` field is too long.',
        },
        '401': {
          description:
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:schedule** scope.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '403': {
          description: '* Only partners and affiliates may add non-recurring broadcast segments.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateChannelStreamScheduleSegmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/segment',
    describeRoute({
      summary: 'Deletes a broadcast from the broadcaster’s streaming schedule.',
      description:
        'Removes a broadcast segment from the broadcaster’s streaming schedule.\n\n**NOTE**: For recurring segments, removing a segment removes all segments in the recurring schedule.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      tags: ['Schedule'],
      externalDocs: {
        description: 'Delete Channel Stream Schedule Segment',
        url: 'https://dev.twitch.tv/docs/api/reference#delete-channel-stream-schedule-segment',
      },
      operationId: 'delete-channel-stream-schedule-segment',
      responses: {
        '204': {
          description:
            "Successfully removed the broadcast segment.\n\n__Examples__\n\n_Request:_\n\nRemoves the segment from the broadcaster’s streaming schedule.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/schedule/segment?broadcaster_id=141981764&id=eyJzZWdtZW50SUQiOiI4Y2EwN2E2NC0xYTZkLTRjYWItYWE5Ni0xNjIyYzNjYWUzZDkiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyMX0=' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The _id_ query parameter is required.\n* The ID in the _id_ query parameter is not valid.',
        },
        '401': {
          description:
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:schedule** scope.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the OAuth token.',
        },
      },
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/segment',
    describeRoute({
      summary: 'Updates a scheduled broadcast segment.',
      description:
        'Updates a scheduled broadcast segment.\n\nFor recurring segments, updating a segment’s title, category, duration, and timezone, changes all segments in the recurring schedule, not just the specified segment.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      tags: ['Schedule'],
      externalDocs: {
        description: 'Update Channel Stream Schedule Segment',
        url: 'https://dev.twitch.tv/docs/api/reference#update-channel-stream-schedule-segment',
      },
      operationId: 'update-channel-stream-schedule-segment',
      responses: {
        '200': {
          description: 'Successfully updated the broadcast segment.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateChannelStreamScheduleSegmentResponseSchema),
              ),
              examples: {
                Example: {
                  description:
                    "_Request:_\n\nUpdates the duration of a non-recurring broadcast segment.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/schedule/segment?broadcaster_id=141981764&id=eyJzZWdtZW50SUQiOiJlNGFjYzcyNC0zNzFmLTQwMmMtODFjYS0yM2FkYTc5NzU5ZDQiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyNn0=' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n-H 'Content-Type: application/json' \\\n-d '{\n  \"duration\": \"120\"\n}'\n```",
                  value: {
                    data: {
                      segments: [
                        {
                          id: 'eyJzZWdtZW50SUQiOiJlNGFjYzcyNC0zNzFmLTQwMmMtODFjYS0yM2FkYTc5NzU5ZDQiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyNn0=',
                          start_time: '2021-07-01T18:00:00Z',
                          end_time: '2021-07-01T20:00:00Z',
                          title: 'TwitchDev Monthly Update // July 1, 2021',
                          canceled_until: null,
                          category: { id: '509670', name: 'Science & Technology' },
                          is_recurring: false,
                        },
                      ],
                      broadcaster_id: '141981764',
                      broadcaster_name: 'TwitchDev',
                      broadcaster_login: 'twitchdev',
                      vacation: null,
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            '* The _broadcaster\\_id_ query parameter is required.\n* The ID in the _broadcaster\\_id_ query parameter is not valid.\n* The _id_ query parameter is required.\n* The ID in the _id_ query parameter is not valid.\n* The format of the date and time in the `start_time` field is not valid.\n* The value in the `timezone` field is not valid.\n* The value in the `duration` field is not valid.\n* The ID in the `category_id` field is not valid.\n* The string in the `title` field is too long.',
        },
        '401': {
          description:
            '* The ID in the _broadcaster\\_id_ query parameter must match the user ID in the user access token.\n* The Authorization header is required and must contain a user access token.\n* The user access token must include the **channel:manage:schedule** scope.\n* The access token is not valid.\n* The ID in the Client-Id header must match the client ID in the access token.',
        },
        '404': { description: '* The specified broadcast segment was not found.' },
      },
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ broadcaster_id: Type.String(), id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateChannelStreamScheduleSegmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
