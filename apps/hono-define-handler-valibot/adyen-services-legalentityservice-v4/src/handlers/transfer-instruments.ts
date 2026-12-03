import { Hono } from 'hono'
import {
  postTransferInstrumentsHandler,
  getTransferInstrumentsIdHandler,
  deleteTransferInstrumentsIdHandler,
  patchTransferInstrumentsIdHandler,
} from '../routes'

export const transferInstrumentsHandler = new Hono()
  .post(
    '/transferInstruments',
    postTransferInstrumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transferInstruments/:id',
    getTransferInstrumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transferInstruments/:id',
    deleteTransferInstrumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transferInstruments/:id',
    patchTransferInstrumentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
