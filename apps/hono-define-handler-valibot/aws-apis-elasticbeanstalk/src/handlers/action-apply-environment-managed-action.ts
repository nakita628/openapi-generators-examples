import { Hono } from 'hono'
import {
  getActionApplyEnvironmentManagedActionHandler,
  postActionApplyEnvironmentManagedActionHandler,
} from '../routes'

export const actionApplyEnvironmentManagedActionHandler = new Hono()
  .get(
    '/#Action=ApplyEnvironmentManagedAction',
    getActionApplyEnvironmentManagedActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ApplyEnvironmentManagedAction',
    postActionApplyEnvironmentManagedActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
