import { Hono } from 'hono'
import { postGetTemporaryGlueTableCredentialsHandler } from '../routes'

export const getTemporaryGlueTableCredentialsHandler = new Hono().post(
  '/GetTemporaryGlueTableCredentials',
  postGetTemporaryGlueTableCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
