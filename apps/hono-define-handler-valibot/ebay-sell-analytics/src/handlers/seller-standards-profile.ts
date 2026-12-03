import { Hono } from 'hono'
import {
  getSellerStandardsProfileHandler,
  getSellerStandardsProfileProgramCycleHandler,
} from '../routes'

export const sellerStandardsProfileHandler = new Hono()
  .get(
    '/seller_standards_profile',
    getSellerStandardsProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seller_standards_profile/:program/:cycle',
    getSellerStandardsProfileProgramCycleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
