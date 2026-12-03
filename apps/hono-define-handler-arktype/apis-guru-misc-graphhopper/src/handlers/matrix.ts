import { Hono } from 'hono'
import {
  getMatrixHandler,
  postMatrixHandler,
  postMatrixCalculateHandler,
  getMatrixSolutionJobIdHandler,
} from '../routes'

export const matrixHandler = new Hono()
  .get(
    '/matrix',
    getMatrixHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/matrix',
    postMatrixHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/matrix/calculate',
    postMatrixCalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/matrix/solution/:jobId',
    getMatrixSolutionJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
