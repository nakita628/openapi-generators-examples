import { Hono } from 'hono'
import {
  getMetadataTxsLabelsHandler,
  getMetadataTxsLabelsLabelHandler,
  getMetadataTxsLabelsLabelCborHandler,
} from '../routes'

export const metadataHandler = new Hono()
  .get(
    '/metadata/txs/labels',
    getMetadataTxsLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/txs/labels/:label',
    getMetadataTxsLabelsLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/txs/labels/:label/cbor',
    getMetadataTxsLabelsLabelCborHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
