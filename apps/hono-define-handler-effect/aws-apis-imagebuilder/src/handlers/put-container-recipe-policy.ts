import { Hono } from 'hono'
import { putPutContainerRecipePolicyHandler } from '../routes'

export const putContainerRecipePolicyHandler = new Hono().put(
  '/PutContainerRecipePolicy',
  putPutContainerRecipePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
