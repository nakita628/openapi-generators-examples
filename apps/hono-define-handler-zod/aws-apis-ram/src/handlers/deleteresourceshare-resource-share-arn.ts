import { Hono } from 'hono'
import { deleteDeleteresourceshareResourceShareArnHandler } from '../routes'

export const deleteresourceshareResourceShareArnHandler = new Hono().delete(
  '/deleteresourceshare#resourceShareArn',
  deleteDeleteresourceshareResourceShareArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
