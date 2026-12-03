import { Hono } from 'hono'
import {
  getActionDisassociateIamInstanceProfileHandler,
  postActionDisassociateIamInstanceProfileHandler,
} from '../routes'

export const actionDisassociateIamInstanceProfileHandler = new Hono()
  .get(
    '/#Action=DisassociateIamInstanceProfile',
    getActionDisassociateIamInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateIamInstanceProfile',
    postActionDisassociateIamInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
