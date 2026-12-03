import { Hono } from 'hono'
import {
  getPlansHandler,
  postPlansHandler,
  getPlansCodeHandler,
  putPlansCodeHandler,
  deletePlansCodeHandler,
  getPlansCodeEntitlementsHandler,
  postPlansCodeEntitlementsHandler,
  patchPlansCodeEntitlementsHandler,
  getPlansCodeEntitlementsFeatureCodeHandler,
  deletePlansCodeEntitlementsFeatureCodeHandler,
  deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler,
  postPlansCodeMetadataHandler,
  deletePlansCodeMetadataHandler,
  patchPlansCodeMetadataHandler,
  deletePlansCodeMetadataKeyHandler,
  getPlansCodeChargesHandler,
  postPlansCodeChargesHandler,
  getPlansCodeChargesChargeCodeHandler,
  putPlansCodeChargesChargeCodeHandler,
  deletePlansCodeChargesChargeCodeHandler,
  getPlansCodeChargesChargeCodeFiltersHandler,
  postPlansCodeChargesChargeCodeFiltersHandler,
  getPlansCodeChargesChargeCodeFiltersFilterIdHandler,
  putPlansCodeChargesChargeCodeFiltersFilterIdHandler,
  deletePlansCodeChargesChargeCodeFiltersFilterIdHandler,
  getPlansCodeFixedChargesHandler,
  postPlansCodeFixedChargesHandler,
  getPlansCodeFixedChargesFixedChargeCodeHandler,
  putPlansCodeFixedChargesFixedChargeCodeHandler,
  deletePlansCodeFixedChargesFixedChargeCodeHandler,
} from '../routes'

export const plansHandler = new Hono()
  .get(
    '/plans',
    getPlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plans',
    postPlansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code',
    getPlansCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plans/:code',
    putPlansCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code',
    deletePlansCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/entitlements',
    getPlansCodeEntitlementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plans/:code/entitlements',
    postPlansCodeEntitlementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/plans/:code/entitlements',
    patchPlansCodeEntitlementsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/entitlements/:feature_code',
    getPlansCodeEntitlementsFeatureCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/entitlements/:feature_code',
    deletePlansCodeEntitlementsFeatureCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/plans/:code/metadata',
    postPlansCodeMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/metadata',
    deletePlansCodeMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/plans/:code/metadata',
    patchPlansCodeMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/metadata/:key',
    deletePlansCodeMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/charges',
    getPlansCodeChargesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plans/:code/charges',
    postPlansCodeChargesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/charges/:charge_code',
    getPlansCodeChargesChargeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plans/:code/charges/:charge_code',
    putPlansCodeChargesChargeCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/charges/:charge_code',
    deletePlansCodeChargesChargeCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/charges/:charge_code/filters',
    getPlansCodeChargesChargeCodeFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plans/:code/charges/:charge_code/filters',
    postPlansCodeChargesChargeCodeFiltersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    getPlansCodeChargesChargeCodeFiltersFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    putPlansCodeChargesChargeCodeFiltersFilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    deletePlansCodeChargesChargeCodeFiltersFilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/fixed_charges',
    getPlansCodeFixedChargesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plans/:code/fixed_charges',
    postPlansCodeFixedChargesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    getPlansCodeFixedChargesFixedChargeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    putPlansCodeFixedChargesFixedChargeCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    deletePlansCodeFixedChargesFixedChargeCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
