import { Hono } from 'hono'
import {
  getDirectivesHandler,
  putDirectivesHandler,
  getDirectivesDirectiveIdHandler,
  postDirectivesDirectiveIdHandler,
  deleteDirectivesDirectiveIdHandler,
  postDirectivesDirectiveIdCheckHandler,
} from '../routes'

export const directivesHandler = new Hono()
  .get(
    '/directives',
    getDirectivesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/directives',
    putDirectivesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/directives/:directiveId',
    getDirectivesDirectiveIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/directives/:directiveId',
    postDirectivesDirectiveIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/directives/:directiveId',
    deleteDirectivesDirectiveIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/directives/:directiveId/check',
    postDirectivesDirectiveIdCheckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
