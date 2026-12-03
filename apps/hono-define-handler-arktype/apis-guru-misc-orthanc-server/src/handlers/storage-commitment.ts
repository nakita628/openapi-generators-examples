import { Hono } from 'hono'
import { getStorageCommitmentIdHandler, postStorageCommitmentIdRemoveHandler } from '../routes'

export const storageCommitmentHandler = new Hono()
  .get(
    '/storage-commitment/:id',
    getStorageCommitmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storage-commitment/:id/remove',
    postStorageCommitmentIdRemoveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
