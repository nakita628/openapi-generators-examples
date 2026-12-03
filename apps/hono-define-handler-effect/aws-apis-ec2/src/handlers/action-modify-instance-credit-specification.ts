import { Hono } from 'hono'
import {
  getActionModifyInstanceCreditSpecificationHandler,
  postActionModifyInstanceCreditSpecificationHandler,
} from '../routes'

export const actionModifyInstanceCreditSpecificationHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceCreditSpecification',
    getActionModifyInstanceCreditSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceCreditSpecification',
    postActionModifyInstanceCreditSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
