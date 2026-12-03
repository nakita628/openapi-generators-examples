import { Hono } from 'hono'
import {
  getEmployersHandler,
  postEmployersHandler,
  getEmployersSummaryHandler,
  getEmployersTagTagIdHandler,
  getEmployersTagsHandler,
  getEmployersEffectiveDateHandler,
  getEmployersEffectiveDateSummaryHandler,
} from '../routes'

export const employersHandler = new Hono()
  .get(
    '/Employers',
    getEmployersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employers',
    postEmployersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employers/Summary',
    getEmployersSummaryHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employers/Tag/:TagId',
    getEmployersTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employers/Tags',
    getEmployersTagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employers/:EffectiveDate',
    getEmployersEffectiveDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employers/:EffectiveDate/Summary',
    getEmployersEffectiveDateSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
