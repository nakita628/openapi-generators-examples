import { Hono } from 'hono'
import {
  getDraftRegistrationsIndexHandler,
  postDraftRegistrationsIndexHandler,
  getDraftRegistrationsDraftIdIndexHandler,
  deleteDraftRegistrationsDraftIdIndexHandler,
  patchDraftRegistrationsDraftIdIndexHandler,
  getDraftRegistrationsDraftIdContributorsIndexHandler,
  postDraftRegistrationsDraftIdContributorsIndexHandler,
  getDraftRegistrationsDraftIdContributorsUserIdIndexHandler,
  getDraftRegistrationsDraftIdInstitutionsIndexHandler,
  getDraftRegistrationsDraftIdSubjectsIndexHandler,
} from '../routes'

export const draftRegistrationsHandler = new Hono()
  .get(
    '/draft_registrations/',
    getDraftRegistrationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/draft_registrations/',
    postDraftRegistrationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft_registrations/:draft_id/',
    getDraftRegistrationsDraftIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/draft_registrations/:draft_id/',
    deleteDraftRegistrationsDraftIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/draft_registrations/:draft_id/',
    patchDraftRegistrationsDraftIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft_registrations/:draft_id/contributors/',
    getDraftRegistrationsDraftIdContributorsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/draft_registrations/:draft_id/contributors/',
    postDraftRegistrationsDraftIdContributorsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft_registrations/:draft_id/contributors/:user_id/',
    getDraftRegistrationsDraftIdContributorsUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft_registrations/:draft_id/institutions/',
    getDraftRegistrationsDraftIdInstitutionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/draft_registrations/:draft_id/subjects/',
    getDraftRegistrationsDraftIdSubjectsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
