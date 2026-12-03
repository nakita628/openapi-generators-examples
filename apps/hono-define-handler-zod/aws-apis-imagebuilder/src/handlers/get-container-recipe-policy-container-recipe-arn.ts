import { Hono } from 'hono'
import { getGetContainerRecipePolicyContainerRecipeArnHandler } from '../routes'

export const getContainerRecipePolicyContainerRecipeArnHandler = new Hono().get(
  '/GetContainerRecipePolicy#containerRecipeArn',
  getGetContainerRecipePolicyContainerRecipeArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
