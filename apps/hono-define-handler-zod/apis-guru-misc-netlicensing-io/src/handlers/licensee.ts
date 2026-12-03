import { Hono } from 'hono'
import {
  getLicenseeHandler,
  postLicenseeHandler,
  getLicenseeLicenseeNumberHandler,
  postLicenseeLicenseeNumberHandler,
  deleteLicenseeLicenseeNumberHandler,
  postLicenseeLicenseeNumberTransferHandler,
  postLicenseeLicenseeNumberValidateHandler,
} from '../routes'

export const licenseeHandler = new Hono()
  .get(
    '/licensee',
    getLicenseeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/licensee',
    postLicenseeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/licensee/:licenseeNumber',
    getLicenseeLicenseeNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/licensee/:licenseeNumber',
    postLicenseeLicenseeNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/licensee/:licenseeNumber',
    deleteLicenseeLicenseeNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/licensee/:licenseeNumber/transfer',
    postLicenseeLicenseeNumberTransferHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    postLicenseeLicenseeNumberValidateHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
