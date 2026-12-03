import { Hono } from 'hono'
import {
  getScaAssociationsHandler,
  deleteScaAssociationsHandler,
  patchScaAssociationsHandler,
} from '../routes'

export const scaAssociationsHandler = new Hono()
  .get(
    '/scaAssociations',
    getScaAssociationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scaAssociations',
    deleteScaAssociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/scaAssociations',
    patchScaAssociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
