import { Hono } from 'hono'
import { getGetComponentComponentBuildVersionArnHandler } from '../routes'

export const getComponentComponentBuildVersionArnHandler = new Hono().get(
  '/GetComponent#componentBuildVersionArn',
  getGetComponentComponentBuildVersionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
