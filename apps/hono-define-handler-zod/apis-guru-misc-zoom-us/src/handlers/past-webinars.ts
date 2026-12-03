import { Hono } from 'hono'
import {
  getPastWebinarsWebinarUUIDAbsenteesHandler,
  getPastWebinarsWebinarIdFilesHandler,
  getPastWebinarsWebinarIdInstancesHandler,
  getPastWebinarsWebinarIdParticipantsHandler,
  getPastWebinarsWebinarIdPollsHandler,
  getPastWebinarsWebinarIdQaHandler,
} from '../routes'

export const pastWebinarsHandler = new Hono()
  .get(
    '/past_webinars/:WebinarUUID/absentees',
    getPastWebinarsWebinarUUIDAbsenteesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_webinars/:webinarId/files',
    getPastWebinarsWebinarIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_webinars/:webinarId/instances',
    getPastWebinarsWebinarIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_webinars/:webinarId/participants',
    getPastWebinarsWebinarIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_webinars/:webinarId/polls',
    getPastWebinarsWebinarIdPollsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/past_webinars/:webinarId/qa',
    getPastWebinarsWebinarIdQaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
