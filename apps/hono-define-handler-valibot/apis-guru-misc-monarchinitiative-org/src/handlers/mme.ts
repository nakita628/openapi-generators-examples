import { Hono } from 'hono'
import {
  postMmeDiseaseHandler,
  postMmeFlyHandler,
  postMmeMouseHandler,
  postMmeNematodeHandler,
  postMmeZebrafishHandler,
} from '../routes'

export const mmeHandler = new Hono()
  .post(
    '/mme/disease',
    postMmeDiseaseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mme/fly',
    postMmeFlyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mme/mouse',
    postMmeMouseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mme/nematode',
    postMmeNematodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mme/zebrafish',
    postMmeZebrafishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
