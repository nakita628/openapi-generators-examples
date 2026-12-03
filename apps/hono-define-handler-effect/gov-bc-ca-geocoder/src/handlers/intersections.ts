import { Hono } from 'hono'
import {
  getIntersectionsNearOutputFormatHandler,
  getIntersectionsNearestOutputFormatHandler,
  getIntersectionsWithinOutputFormatHandler,
  getIntersectionsIntersectionIDOutputFormatHandler,
} from '../routes'

export const intersectionsHandler = new Hono()
  .get(
    '/intersections/near.:outputFormat',
    getIntersectionsNearOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intersections/nearest.:outputFormat',
    getIntersectionsNearestOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intersections/within.:outputFormat',
    getIntersectionsWithinOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intersections/:intersectionID.:outputFormat',
    getIntersectionsIntersectionIDOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
