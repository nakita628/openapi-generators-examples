import { Hono } from 'hono'
import {
  postMetadataV0KeysHandler,
  getMetadataV0KeysKeyNameHandler,
  deleteMetadataV0KeysKeyNameHandler,
  patchMetadataV0KeysKeyNameHandler,
  postMetadataV0ListKeysHandler,
} from '../routes'

export const metadataHandler = new Hono()
  .post(
    '/metadata/v0/keys',
    postMetadataV0KeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/v0/keys/:KeyName',
    getMetadataV0KeysKeyNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata/v0/keys/:KeyName',
    deleteMetadataV0KeysKeyNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/metadata/v0/keys/:KeyName',
    patchMetadataV0KeysKeyNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata/v0/list-keys',
    postMetadataV0ListKeysHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
