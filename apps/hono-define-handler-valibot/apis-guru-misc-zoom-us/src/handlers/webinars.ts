import { Hono } from 'hono'
import {
  getWebinarsWebinarIdHandler,
  deleteWebinarsWebinarIdHandler,
  patchWebinarsWebinarIdHandler,
  postWebinarsWebinarIdBatchRegistrantsHandler,
  getWebinarsWebinarIdPanelistsHandler,
  postWebinarsWebinarIdPanelistsHandler,
  deleteWebinarsWebinarIdPanelistsHandler,
  deleteWebinarsWebinarIdPanelistsPanelistIdHandler,
  getWebinarsWebinarIdPollsHandler,
  postWebinarsWebinarIdPollsHandler,
  getWebinarsWebinarIdPollsPollIdHandler,
  putWebinarsWebinarIdPollsPollIdHandler,
  deleteWebinarsWebinarIdPollsPollIdHandler,
  getWebinarsWebinarIdRegistrantsHandler,
  postWebinarsWebinarIdRegistrantsHandler,
  getWebinarsWebinarIdRegistrantsQuestionsHandler,
  patchWebinarsWebinarIdRegistrantsQuestionsHandler,
  putWebinarsWebinarIdRegistrantsStatusHandler,
  getWebinarsWebinarIdRegistrantsRegistrantIdHandler,
  deleteWebinarsWebinarIdRegistrantsRegistrantIdHandler,
  putWebinarsWebinarIdStatusHandler,
  getWebinarsWebinarIdTrackingSourcesHandler,
} from '../routes'

export const webinarsHandler = new Hono()
  .get(
    '/webinars/:webinarId',
    getWebinarsWebinarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webinars/:webinarId',
    deleteWebinarsWebinarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webinars/:webinarId',
    patchWebinarsWebinarIdHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webinars/:webinarId/batch_registrants',
    postWebinarsWebinarIdBatchRegistrantsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/panelists',
    getWebinarsWebinarIdPanelistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webinars/:webinarId/panelists',
    postWebinarsWebinarIdPanelistsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webinars/:webinarId/panelists',
    deleteWebinarsWebinarIdPanelistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webinars/:webinarId/panelists/:panelistId',
    deleteWebinarsWebinarIdPanelistsPanelistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/polls',
    getWebinarsWebinarIdPollsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webinars/:webinarId/polls',
    postWebinarsWebinarIdPollsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/polls/:pollId',
    getWebinarsWebinarIdPollsPollIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webinars/:webinarId/polls/:pollId',
    putWebinarsWebinarIdPollsPollIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webinars/:webinarId/polls/:pollId',
    deleteWebinarsWebinarIdPollsPollIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/registrants',
    getWebinarsWebinarIdRegistrantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webinars/:webinarId/registrants',
    postWebinarsWebinarIdRegistrantsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/registrants/questions',
    getWebinarsWebinarIdRegistrantsQuestionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/webinars/:webinarId/registrants/questions',
    patchWebinarsWebinarIdRegistrantsQuestionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webinars/:webinarId/registrants/status',
    putWebinarsWebinarIdRegistrantsStatusHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/registrants/:registrantId',
    getWebinarsWebinarIdRegistrantsRegistrantIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webinars/:webinarId/registrants/:registrantId',
    deleteWebinarsWebinarIdRegistrantsRegistrantIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/webinars/:webinarId/status',
    putWebinarsWebinarIdStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webinars/:webinarId/tracking_sources',
    getWebinarsWebinarIdTrackingSourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
