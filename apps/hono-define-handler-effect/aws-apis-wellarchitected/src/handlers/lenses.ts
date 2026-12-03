import { Hono } from 'hono'
import {
  getLensesLensAliasSharesHandler,
  postLensesLensAliasSharesHandler,
  postLensesLensAliasVersionsHandler,
  deleteLensesLensAliasClientRequestTokenLensStatusHandler,
  deleteLensesLensAliasSharesShareIdClientRequestTokenHandler,
  getLensesLensAliasExportHandler,
  getLensesLensAliasHandler,
  getLensesLensAliasVersionDifferenceHandler,
  getLensesHandler,
} from '../routes'

export const lensesHandler = new Hono()
  .get(
    '/lenses/:LensAlias/shares',
    getLensesLensAliasSharesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lenses/:LensAlias/shares',
    postLensesLensAliasSharesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lenses/:LensAlias/versions',
    postLensesLensAliasVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lenses/:LensAlias#ClientRequestToken&LensStatus',
    deleteLensesLensAliasClientRequestTokenLensStatusHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/lenses/:LensAlias/shares/:ShareId#ClientRequestToken',
    deleteLensesLensAliasSharesShareIdClientRequestTokenHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/lenses/:LensAlias/export',
    getLensesLensAliasExportHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lenses/:LensAlias',
    getLensesLensAliasHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lenses/:LensAlias/versionDifference',
    getLensesLensAliasVersionDifferenceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lenses',
    getLensesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
