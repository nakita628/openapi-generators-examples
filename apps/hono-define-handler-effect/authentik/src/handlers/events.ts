import { Hono } from 'hono'
import {
  getEventsEventsIndexHandler,
  postEventsEventsIndexHandler,
  getEventsEventsEventUuidIndexHandler,
  putEventsEventsEventUuidIndexHandler,
  deleteEventsEventsEventUuidIndexHandler,
  patchEventsEventsEventUuidIndexHandler,
  getEventsEventsActionsIndexHandler,
  postEventsEventsExportIndexHandler,
  getEventsEventsStatsIndexHandler,
  getEventsEventsTopPerUserIndexHandler,
  getEventsEventsVolumeIndexHandler,
  getEventsNotificationsIndexHandler,
  getEventsNotificationsUuidIndexHandler,
  putEventsNotificationsUuidIndexHandler,
  deleteEventsNotificationsUuidIndexHandler,
  patchEventsNotificationsUuidIndexHandler,
  getEventsNotificationsUuidUsedByIndexHandler,
  postEventsNotificationsMarkAllSeenIndexHandler,
  getEventsRulesIndexHandler,
  postEventsRulesIndexHandler,
  getEventsRulesPbmUuidIndexHandler,
  putEventsRulesPbmUuidIndexHandler,
  deleteEventsRulesPbmUuidIndexHandler,
  patchEventsRulesPbmUuidIndexHandler,
  getEventsRulesPbmUuidUsedByIndexHandler,
  getEventsTransportsIndexHandler,
  postEventsTransportsIndexHandler,
  getEventsTransportsUuidIndexHandler,
  putEventsTransportsUuidIndexHandler,
  deleteEventsTransportsUuidIndexHandler,
  patchEventsTransportsUuidIndexHandler,
  postEventsTransportsUuidTestIndexHandler,
  getEventsTransportsUuidUsedByIndexHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/events/',
    getEventsEventsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/events/',
    postEventsEventsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/events/:event_uuid/',
    getEventsEventsEventUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/events/:event_uuid/',
    putEventsEventsEventUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/events/:event_uuid/',
    deleteEventsEventsEventUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/events/:event_uuid/',
    patchEventsEventsEventUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/events/actions/',
    getEventsEventsActionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/events/export/',
    postEventsEventsExportIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/events/stats/',
    getEventsEventsStatsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/events/top_per_user/',
    getEventsEventsTopPerUserIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/events/volume/',
    getEventsEventsVolumeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/notifications/',
    getEventsNotificationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/notifications/:uuid/',
    getEventsNotificationsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/notifications/:uuid/',
    putEventsNotificationsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/notifications/:uuid/',
    deleteEventsNotificationsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/notifications/:uuid/',
    patchEventsNotificationsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/notifications/:uuid/used_by/',
    getEventsNotificationsUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/notifications/mark_all_seen/',
    postEventsNotificationsMarkAllSeenIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/rules/',
    getEventsRulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/rules/',
    postEventsRulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/rules/:pbm_uuid/',
    getEventsRulesPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/rules/:pbm_uuid/',
    putEventsRulesPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/rules/:pbm_uuid/',
    deleteEventsRulesPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/rules/:pbm_uuid/',
    patchEventsRulesPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/rules/:pbm_uuid/used_by/',
    getEventsRulesPbmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/transports/',
    getEventsTransportsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/transports/',
    postEventsTransportsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/transports/:uuid/',
    getEventsTransportsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/transports/:uuid/',
    putEventsTransportsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/transports/:uuid/',
    deleteEventsTransportsUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/transports/:uuid/',
    patchEventsTransportsUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/transports/:uuid/test/',
    postEventsTransportsUuidTestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/transports/:uuid/used_by/',
    getEventsTransportsUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
