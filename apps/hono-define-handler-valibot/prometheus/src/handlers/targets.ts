import { Hono } from 'hono'
import {
  getTargetsHandler,
  getTargetsMetadataHandler,
  getTargetsRelabelStepsHandler,
} from '../routes'

export const targetsHandler = new Hono()
  .get(
    '/targets',
    getTargetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/metadata',
    getTargetsMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/relabel_steps',
    getTargetsRelabelStepsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
