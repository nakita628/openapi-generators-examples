import { Elysia } from 'elysia'
import { AnnouncementsModel } from './model'

export const announcements = new Elysia()
  .get('/announcements', () => { throw new Error('Not implemented') }, {
    response: {
      200: AnnouncementsModel.listAnnouncementsResponse200,
      401: AnnouncementsModel.listAnnouncementsResponse401,
      403: AnnouncementsModel.listAnnouncementsResponse403,
    },
    detail: {
      tags: ['Announcements'],
      summary: 'List Announcements',
      description:
        'Visible announcements only: withdrawn, expired, and version-incompatible\nentries are filtered out server-side. Bodies are not included; use the\ndetail endpoint to fetch one.\n',
      operationId: 'listAnnouncements',
    },
  })
  .get('/announcements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnouncementsModel.getAnnouncementParams,
    response: {
      200: AnnouncementsModel.getAnnouncementResponse200,
      401: AnnouncementsModel.getAnnouncementResponse401,
      403: AnnouncementsModel.getAnnouncementResponse403,
      404: AnnouncementsModel.getAnnouncementResponse404,
    },
    detail: {
      tags: ['Announcements'],
      summary: 'Get Announcement',
      description:
        'Returns the full announcement including its markdown body. The body\nis lazy-fetched from the bulletin repo on first call and cached\nlocally; subsequent calls read from cache.\n\n404 is returned for unknown ids and for ids that have not yet been\ningested by the fetch job (e.g. calling the API between a new\nbulletin PR merging and the next scheduled reconcile).\n',
      operationId: 'getAnnouncement',
    },
  })
