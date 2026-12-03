import { Hono } from 'hono'
import {
  getSigningProfilesProfileNamePermissionsHandler,
  postSigningProfilesProfileNamePermissionsHandler,
  getSigningProfilesProfileNameHandler,
  putSigningProfilesProfileNameHandler,
  deleteSigningProfilesProfileNameHandler,
  getSigningProfilesHandler,
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionIdHandler,
  putSigningProfilesProfileNameRevokeHandler,
} from '../routes'

export const signingProfilesHandler = new Hono()
  .get(
    '/signing-profiles/:profileName/permissions',
    getSigningProfilesProfileNamePermissionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signing-profiles/:profileName/permissions',
    postSigningProfilesProfileNamePermissionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signing-profiles/:profileName',
    getSigningProfilesProfileNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/signing-profiles/:profileName',
    putSigningProfilesProfileNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/signing-profiles/:profileName',
    deleteSigningProfilesProfileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signing-profiles',
    getSigningProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/signing-profiles/:profileName/permissions/:statementId#revisionId',
    deleteSigningProfilesProfileNamePermissionsStatementIdRevisionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/signing-profiles/:profileName/revoke',
    putSigningProfilesProfileNameRevokeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
