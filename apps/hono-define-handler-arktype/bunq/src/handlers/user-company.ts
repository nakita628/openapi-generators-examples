import { Hono } from 'hono'
import {
  getUserCompanyUserCompanyIDNameHandler,
  getUserCompanyItemIdHandler,
  putUserCompanyItemIdHandler,
} from '../routes'

export const userCompanyHandler = new Hono()
  .get(
    '/user-company/:user-companyID/name',
    getUserCompanyUserCompanyIDNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user-company/:itemId',
    getUserCompanyItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user-company/:itemId',
    putUserCompanyItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
