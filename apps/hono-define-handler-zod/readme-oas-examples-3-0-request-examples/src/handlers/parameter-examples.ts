import { Hono } from 'hono'
import {
  getParameterExamplesParam1Param2Handler,
  putParameterExamplesParam1Param2Handler,
  patchParameterExamplesParam1Param2Handler,
} from '../routes'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    getParameterExamplesParam1Param2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/parameterExamples/:param1/:param2',
    putParameterExamplesParam1Param2Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    patchParameterExamplesParam1Param2Handler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
