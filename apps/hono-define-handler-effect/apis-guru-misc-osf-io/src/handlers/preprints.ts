import { Hono } from 'hono'
import {
  getPreprintsIndexHandler,
  postPreprintsIndexHandler,
  getPreprintsPreprintIdIndexHandler,
  patchPreprintsPreprintIdIndexHandler,
  getPreprintsPreprintIdBibliographicContributorsIndexHandler,
  getPreprintsPreprintIdCitationIndexHandler,
  getPreprintsPreprintIdCitationStyleIdIndexHandler,
  getPreprintsPreprintIdContributorsIndexHandler,
  postPreprintsPreprintIdContributorsIndexHandler,
  getPreprintsPreprintIdContributorsUserIdIndexHandler,
} from '../routes'

export const preprintsHandler = new Hono()
  .get(
    '/preprints/',
    getPreprintsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/preprints/',
    postPreprintsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprints/:preprint_id/',
    getPreprintsPreprintIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/preprints/:preprint_id/',
    patchPreprintsPreprintIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprints/:preprint_id/bibliographic_contributors/',
    getPreprintsPreprintIdBibliographicContributorsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprints/:preprint_id/citation/',
    getPreprintsPreprintIdCitationIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprints/:preprint_id/citation/:style_id/',
    getPreprintsPreprintIdCitationStyleIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprints/:preprint_id/contributors/',
    getPreprintsPreprintIdContributorsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/preprints/:preprint_id/contributors/',
    postPreprintsPreprintIdContributorsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preprints/:preprint_id/contributors/:user_id/',
    getPreprintsPreprintIdContributorsUserIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
