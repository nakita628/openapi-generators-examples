import { Hono } from 'hono'
import { deleteClusterRegistrationsNameHandler, postClusterRegistrationsHandler } from '../routes'

export const clusterRegistrationsHandler = new Hono()
  .delete(
    '/cluster-registrations/:name',
    deleteClusterRegistrationsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster-registrations',
    postClusterRegistrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
