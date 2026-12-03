import { Elysia } from 'elysia'
import { AnnouncementsModel } from './model'

export const announcements = new Elysia()
  .get('/announcements', () => { throw new Error('Not implemented') }, {
    response: { 200: AnnouncementsModel.getAnnouncementsResponse200 },
    detail: {
      tags: ['announcements'],
      summary: 'List global announcements',
      operationId: 'getAnnouncements',
    },
  })
  .post('/announcements', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnnouncementsModel.postAnnouncementsBody,
    response: {
      201: AnnouncementsModel.postAnnouncementsResponse201,
      400: AnnouncementsModel.postAnnouncementsResponse400,
      403: AnnouncementsModel.postAnnouncementsResponse403,
      500: AnnouncementsModel.postAnnouncementsResponse500,
    },
    detail: {
      tags: ['announcements'],
      summary: 'Add a new announcement audio file',
      operationId: 'postAnnouncements',
    },
  })
