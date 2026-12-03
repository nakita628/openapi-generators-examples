import { Hono } from 'hono'
import { getAssociationsSecurityControlIdHandler } from '../routes'

export const associationsSecurityControlIdHandler = new Hono().get(
  '/associations#SecurityControlId',
  getAssociationsSecurityControlIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
