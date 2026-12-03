import { Hono } from 'hono'
import {
  getAssociationsHandler,
  postAssociationsHandler,
  getAssociationsAssociationArnHandler,
  deleteAssociationsAssociationArnHandler,
} from '../routes'

export const associationsHandler = new Hono()
  .get(
    '/associations',
    getAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/associations',
    postAssociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associations/:AssociationArn',
    getAssociationsAssociationArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/associations/:AssociationArn',
    deleteAssociationsAssociationArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
