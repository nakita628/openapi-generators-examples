import { Hono } from 'hono'
import { getTemplateDtoDataTypeHandler } from '../routes'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  getTemplateDtoDataTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
