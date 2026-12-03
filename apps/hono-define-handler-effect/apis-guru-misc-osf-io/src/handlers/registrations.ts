import { Hono } from 'hono'
import {
  getRegistrationsIndexHandler,
  getRegistrationsRegistrationIdIndexHandler,
  patchRegistrationsRegistrationIdIndexHandler,
  getRegistrationsRegistrationIdChildrenIndexHandler,
  getRegistrationsRegistrationIdCitationsIndexHandler,
  getRegistrationsRegistrationIdCitationsCitationIdIndexHandler,
  getRegistrationsRegistrationIdCommentsIndexHandler,
  getRegistrationsRegistrationIdContributorsIndexHandler,
  getRegistrationsRegistrationIdContributorsUserIdIndexHandler,
  getRegistrationsRegistrationIdFilesIndexHandler,
  getRegistrationsRegistrationIdFilesProviderIndexHandler,
  getRegistrationsRegistrationIdFilesProviderPathIndexHandler,
  getRegistrationsRegistrationIdForksIndexHandler,
  postRegistrationsRegistrationIdForksIndexHandler,
  getRegistrationsRegistrationIdIdentifiersIndexHandler,
  getRegistrationsRegistrationIdInstitutionsIndexHandler,
  getRegistrationsRegistrationIdLinkedNodesIndexHandler,
  getRegistrationsRegistrationIdLogsIndexHandler,
  getRegistrationsRegistrationIdViewOnlyLinksIndexHandler,
  getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexHandler,
  getRegistrationsRegistrationIdWikisIndexHandler,
} from '../routes'

export const registrationsHandler = new Hono()
  .get(
    '/registrations/',
    getRegistrationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/',
    getRegistrationsRegistrationIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/registrations/:registration_id/',
    patchRegistrationsRegistrationIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/children/',
    getRegistrationsRegistrationIdChildrenIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/citations/',
    getRegistrationsRegistrationIdCitationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/citations/:citation_id/',
    getRegistrationsRegistrationIdCitationsCitationIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/comments/',
    getRegistrationsRegistrationIdCommentsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/contributors/',
    getRegistrationsRegistrationIdContributorsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/contributors/:user_id/',
    getRegistrationsRegistrationIdContributorsUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/files/',
    getRegistrationsRegistrationIdFilesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/files/:provider/',
    getRegistrationsRegistrationIdFilesProviderIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/files/:provider/:path/',
    getRegistrationsRegistrationIdFilesProviderPathIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/forks/',
    getRegistrationsRegistrationIdForksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registrations/:registration_id/forks/',
    postRegistrationsRegistrationIdForksIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/identifiers/',
    getRegistrationsRegistrationIdIdentifiersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/institutions/',
    getRegistrationsRegistrationIdInstitutionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/linked_nodes/',
    getRegistrationsRegistrationIdLinkedNodesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/logs/',
    getRegistrationsRegistrationIdLogsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/view_only_links/',
    getRegistrationsRegistrationIdViewOnlyLinksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/view_only_links/:link_id/',
    getRegistrationsRegistrationIdViewOnlyLinksLinkIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrations/:registration_id/wikis/',
    getRegistrationsRegistrationIdWikisIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
