import { Hono } from 'hono'
import {
  getLogLevelsHandler,
  postLogLevelsHandler,
  deleteLogLevelsHandler,
  getLogLevelsResourceIdentifierResourceTypeHandler,
  putLogLevelsResourceIdentifierResourceTypeHandler,
  deleteLogLevelsResourceIdentifierResourceTypeHandler,
} from '../routes'

export const logLevelsHandler = new Hono()
  .get(
    '/log-levels',
    getLogLevelsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/log-levels',
    postLogLevelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/log-levels',
    deleteLogLevelsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/log-levels/:ResourceIdentifier#resourceType',
    getLogLevelsResourceIdentifierResourceTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/log-levels/:ResourceIdentifier#resourceType',
    putLogLevelsResourceIdentifierResourceTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/log-levels/:ResourceIdentifier#resourceType',
    deleteLogLevelsResourceIdentifierResourceTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
