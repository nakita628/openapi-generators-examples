import { Hono } from 'hono'
import {
  getPaySlipsHandler,
  getPaySlipsPaySlipIDHandler,
  putPaySlipsPaySlipIDHandler,
} from '../routes'

export const paySlipsHandler = new Hono()
  .get(
    '/PaySlips',
    getPaySlipsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PaySlips/:PaySlipID',
    getPaySlipsPaySlipIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/PaySlips/:PaySlipID',
    putPaySlipsPaySlipIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
