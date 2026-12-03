import { t, type UnwrapSchema } from 'elysia'

export const AnnouncementsModel = {
  listAnnouncementsResponse200: t.Array(
    t.Object(
      {
        id: t.String({ description: 'ULID, immutable once published.' }),
        title: t.String(),
        severity: t.UnionEnum(['info', 'warning', 'critical'], {
          description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
          default: undefined,
        }),
        publishedAt: t.Date({ description: 'ISO-8601 UTC. Drives sort order.' }),
        expiresAt: t.Union([t.Date({ description: 'Null = no expiry.' }), t.Null()]),
        minVersion: t.Union([
          t.String({ description: 'Minimum running version for this announcement to apply.' }),
          t.Null(),
        ]),
        maxVersion: t.Union([
          t.String({ description: 'Maximum running version for this announcement to apply.' }),
          t.Null(),
        ]),
        link: t.Union([
          t.String({ format: 'uri', description: 'Optional external "Read more" URL.' }),
          t.Null(),
        ]),
        readAt: t.Union([
          t.Date({ description: 'When the announcement was opened in the app. Null = unread.' }),
          t.Null(),
        ]),
      },
      { description: 'Announcement without body. Returned by the list endpoint.' },
    ),
  ),
  listAnnouncementsResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  listAnnouncementsResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getAnnouncementParams: t.Object({ id: t.String() }),
  getAnnouncementResponse200: t.Object(
    {
      id: t.String(),
      title: t.String(),
      severity: t.UnionEnum(['info', 'warning', 'critical'], {
        description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
        default: undefined,
      }),
      publishedAt: t.Date(),
      expiresAt: t.Union([t.Date(), t.Null()]),
      minVersion: t.Union([t.String(), t.Null()]),
      maxVersion: t.Union([t.String(), t.Null()]),
      link: t.Union([t.String({ format: 'uri' }), t.Null()]),
      readAt: t.Union([t.Date(), t.Null()]),
      body: t.Union([
        t.String({
          description:
            'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
        }),
        t.Null(),
      ]),
    },
    { description: 'Announcement with the full markdown body. Returned by the detail endpoint.' },
  ),
  getAnnouncementResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getAnnouncementResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getAnnouncementResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type AnnouncementsModel = {
  [k in keyof typeof AnnouncementsModel]: UnwrapSchema<(typeof AnnouncementsModel)[k]>
}
