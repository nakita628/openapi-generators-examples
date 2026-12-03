import { Hono } from 'hono'
import {
  getRouteOptimizationsIndexHandler,
  postRouteOptimizationsIndexHandler,
  getRouteOptimizationsIdIndexHandler,
  postRouteOptimizationsIdCommitIndexHandler,
  getRouteOptimizationsIdResultsIndexHandler,
  getRouteOptimizationsIdRoutesIndexHandler,
  postRouteOptimizationsIdRoutesIndexHandler,
  postRouteOptimizationsIdScheduleIndexHandler,
} from '../routes'

export const routeOptimizationsHandler = new Hono()
  .get(
    '/route_optimizations/',
    getRouteOptimizationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route_optimizations/',
    postRouteOptimizationsIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/route_optimizations/:id/',
    getRouteOptimizationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route_optimizations/:id/commit/',
    postRouteOptimizationsIdCommitIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/route_optimizations/:id/results/',
    getRouteOptimizationsIdResultsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/route_optimizations/:id/routes/',
    getRouteOptimizationsIdRoutesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route_optimizations/:id/routes/',
    postRouteOptimizationsIdRoutesIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/route_optimizations/:id/schedule/',
    postRouteOptimizationsIdScheduleIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
