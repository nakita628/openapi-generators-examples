import { Hono } from 'hono'
import {
  getLicensetemplateHandler,
  postLicensetemplateHandler,
  getLicensetemplateLicenseTemplateNumberHandler,
  postLicensetemplateLicenseTemplateNumberHandler,
  deleteLicensetemplateLicenseTemplateNumberHandler,
} from '../routes'

export const licensetemplateHandler = new Hono()
  .get(
    '/licensetemplate',
    getLicensetemplateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/licensetemplate',
    postLicensetemplateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/licensetemplate/:licenseTemplateNumber',
    getLicensetemplateLicenseTemplateNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/licensetemplate/:licenseTemplateNumber',
    postLicensetemplateLicenseTemplateNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/licensetemplate/:licenseTemplateNumber',
    deleteLicensetemplateLicenseTemplateNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
