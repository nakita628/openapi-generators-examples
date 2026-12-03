import { Hono } from 'hono'
import {
  getActionModifyDefaultCreditSpecificationHandler,
  postActionModifyDefaultCreditSpecificationHandler,
} from '../routes'

export const actionModifyDefaultCreditSpecificationHandler = new Hono()
  .get(
    '/#Action=ModifyDefaultCreditSpecification',
    getActionModifyDefaultCreditSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDefaultCreditSpecification',
    postActionModifyDefaultCreditSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
