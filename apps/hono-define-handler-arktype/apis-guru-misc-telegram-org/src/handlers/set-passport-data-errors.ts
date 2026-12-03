import { Hono } from 'hono'
import { postSetPassportDataErrorsHandler } from '../routes'

export const setPassportDataErrorsHandler = new Hono().post(
  '/setPassportDataErrors',
  postSetPassportDataErrorsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
