import { Hono } from 'hono'
import { getTutorialHandler } from '../routes'

export const tutorialHandler = new Hono().get(
  '/tutorial',
  getTutorialHandler(async (c) => { throw new Error('Not implemented') }),
)
