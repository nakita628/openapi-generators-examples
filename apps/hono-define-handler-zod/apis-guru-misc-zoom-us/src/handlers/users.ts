import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersEmailHandler,
  getUsersMeZakHandler,
  getUsersVanityNameHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  patchUsersUserIdHandler,
  getUsersUserIdAssistantsHandler,
  postUsersUserIdAssistantsHandler,
  deleteUsersUserIdAssistantsHandler,
  deleteUsersUserIdAssistantsAssistantIdHandler,
  putUsersUserIdEmailHandler,
  getUsersUserIdMeetingTemplatesHandler,
  getUsersUserIdMeetingsHandler,
  postUsersUserIdMeetingsHandler,
  getUsersUserIdPacHandler,
  putUsersUserIdPasswordHandler,
  getUsersUserIdPermissionsHandler,
  postUsersUserIdPictureHandler,
  putUsersUserIdPresenceStatusHandler,
  getUsersUserIdRecordingsHandler,
  getUsersUserIdSchedulersHandler,
  deleteUsersUserIdSchedulersHandler,
  deleteUsersUserIdSchedulersSchedulerIdHandler,
  getUsersUserIdSettingsHandler,
  patchUsersUserIdSettingsHandler,
  postUsersUserIdSettingsVirtualBackgroundsHandler,
  deleteUsersUserIdSettingsVirtualBackgroundsHandler,
  putUsersUserIdStatusHandler,
  getUsersUserIdTokenHandler,
  deleteUsersUserIdTokenHandler,
  getUsersUserIdTspHandler,
  postUsersUserIdTspHandler,
  patchUsersUserIdTspSettingsHandler,
  getUsersUserIdTspTspIdHandler,
  deleteUsersUserIdTspTspIdHandler,
  patchUsersUserIdTspTspIdHandler,
  getUsersUserIdWebinarTemplatesHandler,
  getUsersUserIdWebinarsHandler,
  postUsersUserIdWebinarsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/email',
    getUsersEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/zak',
    getUsersMeZakHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/vanity_name',
    getUsersVanityNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId',
    deleteUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId',
    patchUsersUserIdHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/assistants',
    getUsersUserIdAssistantsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/assistants',
    postUsersUserIdAssistantsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/assistants',
    deleteUsersUserIdAssistantsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/assistants/:assistantId',
    deleteUsersUserIdAssistantsAssistantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/email',
    putUsersUserIdEmailHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/meeting_templates',
    getUsersUserIdMeetingTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/meetings',
    getUsersUserIdMeetingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/meetings',
    postUsersUserIdMeetingsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/pac',
    getUsersUserIdPacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/password',
    putUsersUserIdPasswordHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/permissions',
    getUsersUserIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/picture',
    postUsersUserIdPictureHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/presence_status',
    putUsersUserIdPresenceStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/recordings',
    getUsersUserIdRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/schedulers',
    getUsersUserIdSchedulersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/schedulers',
    deleteUsersUserIdSchedulersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/schedulers/:schedulerId',
    deleteUsersUserIdSchedulersSchedulerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/settings',
    getUsersUserIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/settings',
    patchUsersUserIdSettingsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/settings/virtual_backgrounds',
    postUsersUserIdSettingsVirtualBackgroundsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/settings/virtual_backgrounds',
    deleteUsersUserIdSettingsVirtualBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId/status',
    putUsersUserIdStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/token',
    getUsersUserIdTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/token',
    deleteUsersUserIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/tsp',
    getUsersUserIdTspHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/tsp',
    postUsersUserIdTspHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/tsp/settings',
    patchUsersUserIdTspSettingsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/tsp/:tspId',
    getUsersUserIdTspTspIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/tsp/:tspId',
    deleteUsersUserIdTspTspIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId/tsp/:tspId',
    patchUsersUserIdTspTspIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/webinar_templates',
    getUsersUserIdWebinarTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/webinars',
    getUsersUserIdWebinarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/webinars',
    postUsersUserIdWebinarsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
