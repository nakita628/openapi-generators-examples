import { Hono } from 'hono'
import { getClassificationInclusionsHandler, getClassificationInclusionsIdHandler } from '../routes'

export const classificationInclusionsHandler = new Hono()
  .get(
    '/classification_inclusions',
    getClassificationInclusionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classification_inclusions/:id',
    getClassificationInclusionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
