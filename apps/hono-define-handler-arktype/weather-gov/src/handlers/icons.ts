import { Hono } from 'hono'
import {
  getIconsSetTimeOfDayFirstHandler,
  getIconsSetTimeOfDayFirstSecondHandler,
  getIconsHandler,
} from '../routes'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    getIconsSetTimeOfDayFirstHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/icons/:set/:timeOfDay/:first/:second',
    getIconsSetTimeOfDayFirstSecondHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/icons',
    getIconsHandler(async (c) => { throw new Error('Not implemented') }),
  )
