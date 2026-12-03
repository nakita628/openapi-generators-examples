import { Hono } from 'hono'
import { getGetImageImageBuildVersionArnHandler } from '../routes'

export const getImageImageBuildVersionArnHandler = new Hono().get(
  '/GetImage#imageBuildVersionArn',
  getGetImageImageBuildVersionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
