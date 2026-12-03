import { t, type UnwrapSchema } from 'elysia'
import { EventReportSchema } from '../../components/schemas'

export const EventreportsModel = {
  viewEventReportParams: t.Object({
    eventReportId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  viewEventReportResponse200: t.Object({ EventReport: t.Optional(EventReportSchema) }),
  addEventReportParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  addEventReportResponse200: t.Object({ EventReport: t.Optional(EventReportSchema) }),
  editEventReportParams: t.Object({
    eventReportId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editEventReportResponse200: t.Object({ EventReport: t.Optional(EventReportSchema) }),
  deleteEventReportParams: t.Object({
    eventReportId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteEventReportResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Event report 1 soft deleted.' })),
    message: t.Optional(
      t.String({ example: 'Event Report 1 could not be soft deleted. Reasons: Errors' }),
    ),
    url: t.Optional(t.String({ example: '/eventReport/delete/1' })),
    errors: t.Optional(
      t.Union([
        t.String({
          example: 'Event Report was not deleted.',
          description: 'Only present if an error occurred when deleting the event',
        }),
        t.Null(),
      ]),
    ),
  }),
  hardDeleteEventReportParams: t.Object({
    eventReportId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    hardDelete: t.UnionEnum(['0', '1'], { default: undefined }),
  }),
  hardDeleteEventReportResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Event report 1 soft deleted.' })),
    message: t.Optional(
      t.String({ example: 'Event Report 1 could not be soft deleted. Reasons: Errors' }),
    ),
    url: t.Optional(t.String({ example: '/eventReport/delete/1' })),
    errors: t.Optional(
      t.Union([
        t.String({
          example: 'Event Report was not deleted.',
          description: 'Only present if an error occurred when deleting the event',
        }),
        t.Null(),
      ]),
    ),
  }),
  restoreEventReportParams: t.Object({
    eventReportId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  restoreEventReportResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Event report 1 restored.' })),
    message: t.Optional(
      t.String({ example: 'Event Report 1 could not be restored. Reasons: Errors' }),
    ),
    url: t.Optional(t.String({ example: '/eventReport/restore/1' })),
    errors: t.Optional(
      t.Union([
        t.String({
          example: 'Event Report was not restored.',
          description: 'Only present if an error occurred when deleting the event',
        }),
        t.Null(),
      ]),
    ),
  }),
  indexEventReportResponse200: t.Array(t.Object({ EventReport: t.Optional(EventReportSchema) })),
  importFromURLEventReportParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  importFromURLEventReportBody: t.Object({
    url: t.Optional(t.String({ example: 'https://domain.example/blogpost/123.pdf' })),
  }),
  importFromURLEventReportResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the event report was successfully created, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({
          description: '`true` if the event report was successfully created, `false` if it failed',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Event report imported' })),
    message: t.Optional(t.String({ example: 'Report downloaded and created' })),
    url: t.Optional(t.String({ example: '/eventReport/importReportFromUrl/1' })),
    errors: t.Optional(
      t.Union([
        t.String({
          example:
            'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
          description: 'Only present if an error occurred when deleting the event',
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type EventreportsModel = {
  [k in keyof typeof EventreportsModel]: UnwrapSchema<(typeof EventreportsModel)[k]>
}
