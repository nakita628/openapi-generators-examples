import { Hono } from 'hono'
import {
  getActionAssociateIamInstanceProfileHandler,
  postActionAssociateIamInstanceProfileHandler,
} from '../routes'

export const actionAssociateIamInstanceProfileHandler = new Hono()
  .get(
    '/#Action=AssociateIamInstanceProfile',
    getActionAssociateIamInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateIamInstanceProfile',
    postActionAssociateIamInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
