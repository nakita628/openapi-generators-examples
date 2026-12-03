import { Hono } from 'hono'
import { deleteDeleteImageImageBuildVersionArnHandler } from '../routes'

export const deleteImageImageBuildVersionArnHandler = new Hono().delete(
  '/DeleteImage#imageBuildVersionArn',
  deleteDeleteImageImageBuildVersionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
