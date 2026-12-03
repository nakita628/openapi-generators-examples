import { Hono } from 'hono'
import {
  getActionModifyFpgaImageAttributeHandler,
  postActionModifyFpgaImageAttributeHandler,
} from '../routes'

export const actionModifyFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyFpgaImageAttribute',
    getActionModifyFpgaImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyFpgaImageAttribute',
    postActionModifyFpgaImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
