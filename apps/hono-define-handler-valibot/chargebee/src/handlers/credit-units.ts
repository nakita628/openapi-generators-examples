import { Hono } from 'hono'
import {
  getCreditUnitsHandler,
  postCreditUnitsHandler,
  postCreditUnitsCreditUnitIdArchiveCommandHandler,
  postCreditUnitsCreditUnitIdHandler,
  postCreditUnitsCreditUnitIdReactivateCommandHandler,
} from '../routes'

export const creditUnitsHandler = new Hono()
  .get(
    '/credit_units',
    getCreditUnitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_units',
    postCreditUnitsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_units/:credit-unit-id/archive_command',
    postCreditUnitsCreditUnitIdArchiveCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_units/:credit-unit-id',
    postCreditUnitsCreditUnitIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_units/:credit-unit-id/reactivate_command',
    postCreditUnitsCreditUnitIdReactivateCommandHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
