import { Hono } from 'hono'
import {
  getActionRequestEnvironmentInfoHandler,
  postActionRequestEnvironmentInfoHandler,
} from '../routes'

export const actionRequestEnvironmentInfoHandler = new Hono()
  .get(
    '/#Action=RequestEnvironmentInfo',
    getActionRequestEnvironmentInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RequestEnvironmentInfo',
    postActionRequestEnvironmentInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
