import { Hono } from 'hono'
import {
  getNodesIndexHandler,
  postNodesIndexHandler,
  getNodesNodeIdIndexHandler,
  deleteNodesNodeIdIndexHandler,
  patchNodesNodeIdIndexHandler,
  getNodesNodeIdAddonsIndexHandler,
  getNodesNodeIdAddonsProviderIndexHandler,
  patchNodesNodeIdAddonsProviderIndexHandler,
  getNodesNodeIdAddonsProviderFoldersIndexHandler,
  getNodesNodeIdChildrenIndexHandler,
  postNodesNodeIdChildrenIndexHandler,
  getNodesNodeIdCitationIndexHandler,
  getNodesNodeIdCitationStyleIdIndexHandler,
  getNodesNodeIdCommentsIndexHandler,
  postNodesNodeIdCommentsIndexHandler,
  getNodesNodeIdContributorsIndexHandler,
  postNodesNodeIdContributorsIndexHandler,
  getNodesNodeIdContributorsUserIdIndexHandler,
  deleteNodesNodeIdContributorsUserIdIndexHandler,
  patchNodesNodeIdContributorsUserIdIndexHandler,
  getNodesNodeIdDraftRegistrationsIndexHandler,
  postNodesNodeIdDraftRegistrationsIndexHandler,
  getNodesNodeIdDraftRegistrationsDraftIdIndexHandler,
  deleteNodesNodeIdDraftRegistrationsDraftIdIndexHandler,
  patchNodesNodeIdDraftRegistrationsDraftIdIndexHandler,
  getNodesNodeIdFilesIndexHandler,
  getNodesNodeIdFilesProvidersProviderIndexHandler,
  getNodesNodeIdFilesProviderIndexHandler,
  getNodesNodeIdFilesProviderPathIndexHandler,
  getNodesNodeIdForksIndexHandler,
  postNodesNodeIdForksIndexHandler,
  getNodesNodeIdIdentifiersIndexHandler,
  getNodesNodeIdInstitutionsIndexHandler,
  getNodesNodeIdLinkedNodesIndexHandler,
  getNodesNodeIdLogsIndexHandler,
  getNodesNodeIdPreprintsIndexHandler,
  getNodesNodeIdRegistrationsIndexHandler,
  getNodesNodeIdViewOnlyLinksIndexHandler,
  getNodesNodeIdViewOnlyLinksLinkIdIndexHandler,
  getNodesNodeIdWikisIndexHandler,
} from '../routes'

export const nodesHandler = new Hono()
  .get(
    '/nodes/',
    getNodesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/',
    postNodesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/',
    getNodesNodeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/nodes/:node_id/',
    deleteNodesNodeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/nodes/:node_id/',
    patchNodesNodeIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/addons/',
    getNodesNodeIdAddonsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/addons/:provider/',
    getNodesNodeIdAddonsProviderIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/nodes/:node_id/addons/:provider/',
    patchNodesNodeIdAddonsProviderIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/addons/:provider/folders/',
    getNodesNodeIdAddonsProviderFoldersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/children/',
    getNodesNodeIdChildrenIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:node_id/children/',
    postNodesNodeIdChildrenIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/citation/',
    getNodesNodeIdCitationIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/citation/:style_id/',
    getNodesNodeIdCitationStyleIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/comments/',
    getNodesNodeIdCommentsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:node_id/comments/',
    postNodesNodeIdCommentsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/contributors/',
    getNodesNodeIdContributorsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:node_id/contributors/',
    postNodesNodeIdContributorsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/contributors/:user_id/',
    getNodesNodeIdContributorsUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/nodes/:node_id/contributors/:user_id/',
    deleteNodesNodeIdContributorsUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/nodes/:node_id/contributors/:user_id/',
    patchNodesNodeIdContributorsUserIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/draft_registrations/',
    getNodesNodeIdDraftRegistrationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:node_id/draft_registrations/',
    postNodesNodeIdDraftRegistrationsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    getNodesNodeIdDraftRegistrationsDraftIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    deleteNodesNodeIdDraftRegistrationsDraftIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    patchNodesNodeIdDraftRegistrationsDraftIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/files/',
    getNodesNodeIdFilesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/files/providers/:provider/',
    getNodesNodeIdFilesProvidersProviderIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/files/:provider/',
    getNodesNodeIdFilesProviderIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/files/:provider/:path/',
    getNodesNodeIdFilesProviderPathIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/forks/',
    getNodesNodeIdForksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/nodes/:node_id/forks/',
    postNodesNodeIdForksIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/identifiers/',
    getNodesNodeIdIdentifiersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/institutions/',
    getNodesNodeIdInstitutionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/linked_nodes/',
    getNodesNodeIdLinkedNodesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/logs/',
    getNodesNodeIdLogsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/preprints/',
    getNodesNodeIdPreprintsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/registrations/',
    getNodesNodeIdRegistrationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/view_only_links/',
    getNodesNodeIdViewOnlyLinksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/view_only_links/:link_id/',
    getNodesNodeIdViewOnlyLinksLinkIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nodes/:node_id/wikis/',
    getNodesNodeIdWikisIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
