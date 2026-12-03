import { Hono } from 'hono'
import { putPutImageRecipePolicyHandler } from '../routes'

export const putImageRecipePolicyHandler = new Hono().put(
  '/PutImageRecipePolicy',
  putPutImageRecipePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
