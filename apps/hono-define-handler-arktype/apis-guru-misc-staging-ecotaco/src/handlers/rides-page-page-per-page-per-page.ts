import { Hono } from 'hono'
import {
  getRidesPagePagePerPagePerPageHandler,
  postRidesPagePagePerPagePerPageHandler,
} from '../routes'

export const ridesPagePagePerPagePerPageHandler = new Hono()
  .get(
    '/rides?page=:page&per_page=:per_page',
    getRidesPagePagePerPagePerPageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rides?page=:page&per_page=:per_page',
    postRidesPagePagePerPagePerPageHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
