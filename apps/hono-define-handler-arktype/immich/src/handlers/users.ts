import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersMeHandler,
  putUsersMeHandler,
  getUsersMeCalendarHeatmapHandler,
  getUsersMeLicenseHandler,
  putUsersMeLicenseHandler,
  deleteUsersMeLicenseHandler,
  getUsersMeOnboardingHandler,
  putUsersMeOnboardingHandler,
  deleteUsersMeOnboardingHandler,
  getUsersMePreferencesHandler,
  putUsersMePreferencesHandler,
  postUsersProfileImageHandler,
  deleteUsersProfileImageHandler,
  getUsersIdHandler,
  getUsersIdProfileImageHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me',
    putUsersMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/calendar-heatmap',
    getUsersMeCalendarHeatmapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/license',
    getUsersMeLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/license',
    putUsersMeLicenseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/license',
    deleteUsersMeLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/onboarding',
    getUsersMeOnboardingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/onboarding',
    putUsersMeOnboardingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/me/onboarding',
    deleteUsersMeOnboardingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/preferences',
    getUsersMePreferencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/me/preferences',
    putUsersMePreferencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/profile-image',
    postUsersProfileImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/profile-image',
    deleteUsersProfileImageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/profile-image',
    getUsersIdProfileImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
