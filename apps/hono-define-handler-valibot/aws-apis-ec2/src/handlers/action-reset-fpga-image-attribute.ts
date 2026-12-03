import { Hono } from 'hono'
import {
  getActionResetFpgaImageAttributeHandler,
  postActionResetFpgaImageAttributeHandler,
} from '../routes'

export const actionResetFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ResetFpgaImageAttribute',
    getActionResetFpgaImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetFpgaImageAttribute',
    postActionResetFpgaImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
