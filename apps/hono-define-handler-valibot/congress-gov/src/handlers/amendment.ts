import { Hono } from 'hono'
import {
  getAmendmentHandler,
  getAmendmentCongressHandler,
  getAmendmentCongressAmendmentTypeHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberActionsHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsHandler,
  getAmendmentCongressAmendmentTypeAmendmentNumberTextHandler,
} from '../routes'

export const amendmentHandler = new Hono()
  .get(
    '/amendment',
    getAmendmentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amendment/:congress',
    getAmendmentCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amendment/:congress/:amendmentType',
    getAmendmentCongressAmendmentTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber',
    getAmendmentCongressAmendmentTypeAmendmentNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber/actions',
    getAmendmentCongressAmendmentTypeAmendmentNumberActionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber/cosponsors',
    getAmendmentCongressAmendmentTypeAmendmentNumberCosponsorsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber/amendments',
    getAmendmentCongressAmendmentTypeAmendmentNumberAmendmentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber/text',
    getAmendmentCongressAmendmentTypeAmendmentNumberTextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
