import { Hono } from 'hono'
import {
  getSequenceServiceInfoHandler,
  getSequenceIdHandler,
  getSequenceIdMetadataHandler,
} from '../routes'

export const sequenceHandler = new Hono()
  .get(
    '/sequence/service-info',
    getSequenceServiceInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sequence/:id',
    getSequenceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sequence/:id/metadata',
    getSequenceIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
