import { Hono } from 'hono'
import {
  postLifecycleIterationsIndexHandler,
  getLifecycleIterationsLatestContentTypeObjectIdIndexHandler,
  getLifecycleIterationsOpenIndexHandler,
  postLifecycleReviewsIndexHandler,
  getLifecycleRulesIndexHandler,
  postLifecycleRulesIndexHandler,
  getLifecycleRulesIdIndexHandler,
  putLifecycleRulesIdIndexHandler,
  deleteLifecycleRulesIdIndexHandler,
  patchLifecycleRulesIdIndexHandler,
  getLifecycleUserExpirationRulesIndexHandler,
  postLifecycleUserExpirationRulesIndexHandler,
  getLifecycleUserExpirationRulesIdIndexHandler,
  putLifecycleUserExpirationRulesIdIndexHandler,
  deleteLifecycleUserExpirationRulesIdIndexHandler,
  patchLifecycleUserExpirationRulesIdIndexHandler,
  getLifecycleUserExpirationRulesIdPreviewIndexHandler,
  postLifecycleUserExpirationRulesIdPreviewIndexHandler,
  getLifecycleUserExpirationRulesIdUsedByIndexHandler,
  getLifecycleUserOffboardingIndexHandler,
  postLifecycleUserOffboardingIndexHandler,
  getLifecycleUserOffboardingIdIndexHandler,
  deleteLifecycleUserOffboardingIdIndexHandler,
} from '../routes'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/iterations/',
    postLifecycleIterationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/iterations/latest/:content_type/:object_id/',
    getLifecycleIterationsLatestContentTypeObjectIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/iterations/open/',
    getLifecycleIterationsOpenIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lifecycle/reviews/',
    postLifecycleReviewsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/rules/',
    getLifecycleRulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lifecycle/rules/',
    postLifecycleRulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/rules/:id/',
    getLifecycleRulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lifecycle/rules/:id/',
    putLifecycleRulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lifecycle/rules/:id/',
    deleteLifecycleRulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/lifecycle/rules/:id/',
    patchLifecycleRulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/user_expiration_rules/',
    getLifecycleUserExpirationRulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lifecycle/user_expiration_rules/',
    postLifecycleUserExpirationRulesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/',
    getLifecycleUserExpirationRulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lifecycle/user_expiration_rules/:id/',
    putLifecycleUserExpirationRulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lifecycle/user_expiration_rules/:id/',
    deleteLifecycleUserExpirationRulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/lifecycle/user_expiration_rules/:id/',
    patchLifecycleUserExpirationRulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/preview/',
    getLifecycleUserExpirationRulesIdPreviewIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lifecycle/user_expiration_rules/:id/preview/',
    postLifecycleUserExpirationRulesIdPreviewIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/used_by/',
    getLifecycleUserExpirationRulesIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/user_offboarding/',
    getLifecycleUserOffboardingIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lifecycle/user_offboarding/',
    postLifecycleUserOffboardingIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lifecycle/user_offboarding/:id/',
    getLifecycleUserOffboardingIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lifecycle/user_offboarding/:id/',
    deleteLifecycleUserOffboardingIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
