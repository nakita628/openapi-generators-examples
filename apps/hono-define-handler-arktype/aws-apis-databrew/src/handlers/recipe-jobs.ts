import { Hono } from 'hono'
import { postRecipeJobsHandler, putRecipeJobsNameHandler } from '../routes'

export const recipeJobsHandler = new Hono()
  .post(
    '/recipeJobs',
    postRecipeJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/recipeJobs/:name',
    putRecipeJobsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
