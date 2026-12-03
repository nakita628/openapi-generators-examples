import { Hono } from 'hono'
import {
  getActionGetDefaultCreditSpecificationHandler,
  postActionGetDefaultCreditSpecificationHandler,
} from '../routes'

export const actionGetDefaultCreditSpecificationHandler = new Hono()
  .get(
    '/#Action=GetDefaultCreditSpecification',
    getActionGetDefaultCreditSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetDefaultCreditSpecification',
    postActionGetDefaultCreditSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
