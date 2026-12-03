import { Hono } from 'hono'
import {
  getTransformTransformDefinitionIdHandler,
  putTransformTransformDefinitionIdHandler,
  deleteTransformTransformDefinitionIdHandler,
} from '../routes'

export const transformHandler = new Hono()
  .get(
    '/Transform/:TransformDefinitionId',
    getTransformTransformDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Transform/:TransformDefinitionId',
    putTransformTransformDefinitionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Transform/:TransformDefinitionId',
    deleteTransformTransformDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
