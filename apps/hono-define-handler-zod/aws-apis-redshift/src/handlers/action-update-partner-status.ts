import { Hono } from 'hono'
import {
  getActionUpdatePartnerStatusHandler,
  postActionUpdatePartnerStatusHandler,
} from '../routes'

export const actionUpdatePartnerStatusHandler = new Hono()
  .get(
    '/#Action=UpdatePartnerStatus',
    getActionUpdatePartnerStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdatePartnerStatus',
    postActionUpdatePartnerStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
