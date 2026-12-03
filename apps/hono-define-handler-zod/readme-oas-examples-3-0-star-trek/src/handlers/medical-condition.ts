import { Hono } from 'hono'
import {
  getMedicalConditionHandler,
  getMedicalConditionSearchHandler,
  postMedicalConditionSearchHandler,
} from '../routes'

export const medicalConditionHandler = new Hono()
  .get(
    '/medicalCondition',
    getMedicalConditionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/medicalCondition/search',
    getMedicalConditionSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/medicalCondition/search',
    postMedicalConditionSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
