import { Hono } from 'hono'
import { getSetupLakefsHandler, postSetupLakefsHandler } from '../routes'

export const setupLakefsHandler = new Hono()
  .get(
    '/setup_lakefs',
    getSetupLakefsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup_lakefs',
    postSetupLakefsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
