import { Hono } from 'hono'
import {
  getFindingsPublicationConfigurationHandler,
  putFindingsPublicationConfigurationHandler,
} from '../routes'

export const findingsPublicationConfigurationHandler = new Hono()
  .get(
    '/findings-publication-configuration',
    getFindingsPublicationConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/findings-publication-configuration',
    putFindingsPublicationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
