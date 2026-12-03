import { Hono } from 'hono'
import { postAnythingAllParamTypesIdId2Handler } from '../routes'

export const anythingHandler = new Hono().post(
  '/anything/all-param-types/:id/:id2',
  postAnythingAllParamTypesIdId2Handler(async (c, { param, query, header, cookie, json }) => { throw new Error('Not implemented') }),
)
