import { Hono } from 'hono'
import {
  getOperationUpdateJobActionUpdateJobHandler,
  postOperationUpdateJobActionUpdateJobHandler,
} from '../routes'

export const operationUpdateJobActionUpdateJobHandler = new Hono()
  .get(
    '/#Operation=UpdateJob&Action=UpdateJob',
    getOperationUpdateJobActionUpdateJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Operation=UpdateJob&Action=UpdateJob',
    postOperationUpdateJobActionUpdateJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
