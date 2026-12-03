import { t, type UnwrapSchema } from 'elysia'
import { DataEventListSchema, DataEventSummarySchema } from '../../components/schemas'

export const EventsModel = {
  lisDataEventsQuery: t.Object({
    filter: t.Union([
      t.Object(
        { user_id: t.String() },
        { additionalProperties: false, title: 'user_id query parameter' },
      ),
      t.Object(
        { intercom_user_id: t.String() },
        { additionalProperties: false, title: 'intercom_user_id query parameter' },
      ),
      t.Object(
        { email: t.String() },
        { additionalProperties: false, title: 'email query parameter' },
      ),
      t.Object(
        { anonymous_id: t.String() },
        { additionalProperties: false, title: 'anonymous_id query parameter' },
      ),
    ]),
    type: t.UnionEnum(['user', 'lead'], { default: undefined }),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    before: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    summary: t.Optional(t.Boolean()),
  }),
  lisDataEventsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  lisDataEventsResponse200: t.Union([DataEventListSchema, DataEventSummarySchema]),
  createDataEventHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  dataEventSummariesHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
