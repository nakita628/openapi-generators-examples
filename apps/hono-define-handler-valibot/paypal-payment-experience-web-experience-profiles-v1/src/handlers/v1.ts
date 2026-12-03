import { Hono } from 'hono'
import {
  getV1PaymentExperienceWebProfilesHandler,
  postV1PaymentExperienceWebProfilesHandler,
  getV1PaymentExperienceWebProfilesIdHandler,
  putV1PaymentExperienceWebProfilesIdHandler,
  deleteV1PaymentExperienceWebProfilesIdHandler,
  patchV1PaymentExperienceWebProfilesIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-experience/web-profiles',
    getV1PaymentExperienceWebProfilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-experience/web-profiles',
    postV1PaymentExperienceWebProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-experience/web-profiles/:id',
    getV1PaymentExperienceWebProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payment-experience/web-profiles/:id',
    putV1PaymentExperienceWebProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/payment-experience/web-profiles/:id',
    deleteV1PaymentExperienceWebProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/payment-experience/web-profiles/:id',
    patchV1PaymentExperienceWebProfilesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
