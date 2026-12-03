import { Hono } from 'hono'
import { getSpecificationOpenapiv3Handler } from '../routes'

export const specificationOpenapiv3Handler = new Hono().get(
  '/specification_openapiv3',
  getSpecificationOpenapiv3Handler(async (c) => { throw new Error('Not implemented') }),
)
