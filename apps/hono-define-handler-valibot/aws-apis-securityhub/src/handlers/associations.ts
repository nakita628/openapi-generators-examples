import { Hono } from 'hono'
import { postAssociationsBatchGetHandler, patchAssociationsHandler } from '../routes'

export const associationsHandler = new Hono()
  .post(
    '/associations/batchGet',
    postAssociationsBatchGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/associations',
    patchAssociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
