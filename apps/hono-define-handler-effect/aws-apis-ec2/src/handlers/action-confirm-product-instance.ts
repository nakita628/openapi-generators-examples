import { Hono } from 'hono'
import {
  getActionConfirmProductInstanceHandler,
  postActionConfirmProductInstanceHandler,
} from '../routes'

export const actionConfirmProductInstanceHandler = new Hono()
  .get(
    '/#Action=ConfirmProductInstance',
    getActionConfirmProductInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ConfirmProductInstance',
    postActionConfirmProductInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
