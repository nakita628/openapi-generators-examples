import { Hono } from 'hono'
import {
  getActionGenerateServiceLastAccessedDetailsHandler,
  postActionGenerateServiceLastAccessedDetailsHandler,
} from '../routes'

export const actionGenerateServiceLastAccessedDetailsHandler = new Hono()
  .get(
    '/#Action=GenerateServiceLastAccessedDetails',
    getActionGenerateServiceLastAccessedDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GenerateServiceLastAccessedDetails',
    postActionGenerateServiceLastAccessedDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
