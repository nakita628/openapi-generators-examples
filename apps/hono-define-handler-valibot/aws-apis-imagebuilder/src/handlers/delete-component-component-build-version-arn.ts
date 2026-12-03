import { Hono } from 'hono'
import { deleteDeleteComponentComponentBuildVersionArnHandler } from '../routes'

export const deleteComponentComponentBuildVersionArnHandler = new Hono().delete(
  '/DeleteComponent#componentBuildVersionArn',
  deleteDeleteComponentComponentBuildVersionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
