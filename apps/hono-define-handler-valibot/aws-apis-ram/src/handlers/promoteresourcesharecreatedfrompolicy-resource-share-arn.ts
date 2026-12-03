import { Hono } from 'hono'
import { postPromoteresourcesharecreatedfrompolicyResourceShareArnHandler } from '../routes'

export const promoteresourcesharecreatedfrompolicyResourceShareArnHandler = new Hono().post(
  '/promoteresourcesharecreatedfrompolicy#resourceShareArn',
  postPromoteresourcesharecreatedfrompolicyResourceShareArnHandler(
    async (c, { query, header }) => { throw new Error('Not implemented') },
  ),
)
