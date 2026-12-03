import { Hono } from 'hono'
import {
  getActionGetInstanceUefiDataHandler,
  postActionGetInstanceUefiDataHandler,
} from '../routes'

export const actionGetInstanceUefiDataHandler = new Hono()
  .get(
    '/#Action=GetInstanceUefiData',
    getActionGetInstanceUefiDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetInstanceUefiData',
    postActionGetInstanceUefiDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
