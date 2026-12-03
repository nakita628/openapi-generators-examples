import { Hono } from 'hono'
import {
  postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeHandler,
  postAnalystDataEditAnalystTypeAnalystDataIDHandler,
  deleteAnalystDataDeleteAnalystTypeAnalystDataIDHandler,
  getAnalystDataIndexAnalystTypeHandler,
  getAnalystDataViewAnalystTypeAnalystDataIDHandler,
  postAnalystDataIndexMinimalHandler,
} from '../routes'

export const analystDataHandler = new Hono()
  .post(
    '/analystData/add/:analystType/:analystObjectUUID/:analystObjectType',
    postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectTypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    postAnalystDataEditAnalystTypeAnalystDataIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    deleteAnalystDataDeleteAnalystTypeAnalystDataIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analystData/index/:analystType',
    getAnalystDataIndexAnalystTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    getAnalystDataViewAnalystTypeAnalystDataIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analystData/indexMinimal',
    postAnalystDataIndexMinimalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
