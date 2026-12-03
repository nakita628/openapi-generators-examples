import { Hono } from 'hono'
import {
  getPosItemsHandler,
  postPosItemsHandler,
  getPosItemsIdHandler,
  deletePosItemsIdHandler,
  patchPosItemsIdHandler,
  getPosLocationsHandler,
  postPosLocationsHandler,
  getPosLocationsIdHandler,
  deletePosLocationsIdHandler,
  patchPosLocationsIdHandler,
  getPosMerchantsHandler,
  postPosMerchantsHandler,
  getPosMerchantsIdHandler,
  deletePosMerchantsIdHandler,
  patchPosMerchantsIdHandler,
  getPosModifierGroupsHandler,
  postPosModifierGroupsHandler,
  getPosModifierGroupsIdHandler,
  deletePosModifierGroupsIdHandler,
  patchPosModifierGroupsIdHandler,
  getPosModifiersHandler,
  postPosModifiersHandler,
  getPosModifiersIdHandler,
  deletePosModifiersIdHandler,
  patchPosModifiersIdHandler,
  getPosOrderTypesHandler,
  postPosOrderTypesHandler,
  getPosOrderTypesIdHandler,
  deletePosOrderTypesIdHandler,
  patchPosOrderTypesIdHandler,
  getPosOrdersHandler,
  postPosOrdersHandler,
  getPosOrdersIdHandler,
  deletePosOrdersIdHandler,
  patchPosOrdersIdHandler,
  postPosOrdersIdPayHandler,
  getPosPaymentsHandler,
  postPosPaymentsHandler,
  getPosPaymentsIdHandler,
  deletePosPaymentsIdHandler,
  patchPosPaymentsIdHandler,
  getPosTendersHandler,
  postPosTendersHandler,
  getPosTendersIdHandler,
  deletePosTendersIdHandler,
  patchPosTendersIdHandler,
} from '../routes'

export const posHandler = new Hono()
  .get(
    '/pos/items',
    getPosItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/items',
    postPosItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/items/:id',
    getPosItemsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/items/:id',
    deletePosItemsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/items/:id',
    patchPosItemsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/locations',
    getPosLocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/locations',
    postPosLocationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/locations/:id',
    getPosLocationsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/locations/:id',
    deletePosLocationsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/locations/:id',
    patchPosLocationsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/merchants',
    getPosMerchantsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/merchants',
    postPosMerchantsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/merchants/:id',
    getPosMerchantsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/merchants/:id',
    deletePosMerchantsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/merchants/:id',
    patchPosMerchantsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/modifier-groups',
    getPosModifierGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/modifier-groups',
    postPosModifierGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/modifier-groups/:id',
    getPosModifierGroupsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/modifier-groups/:id',
    deletePosModifierGroupsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/modifier-groups/:id',
    patchPosModifierGroupsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/modifiers',
    getPosModifiersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/modifiers',
    postPosModifiersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/modifiers/:id',
    getPosModifiersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/modifiers/:id',
    deletePosModifiersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/modifiers/:id',
    patchPosModifiersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/order-types',
    getPosOrderTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/order-types',
    postPosOrderTypesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/order-types/:id',
    getPosOrderTypesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/order-types/:id',
    deletePosOrderTypesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/order-types/:id',
    patchPosOrderTypesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/orders',
    getPosOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/orders',
    postPosOrdersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/orders/:id',
    getPosOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/orders/:id',
    deletePosOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/orders/:id',
    patchPosOrdersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/orders/:id/pay',
    postPosOrdersIdPayHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/payments',
    getPosPaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/payments',
    postPosPaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/payments/:id',
    getPosPaymentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/payments/:id',
    deletePosPaymentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/payments/:id',
    patchPosPaymentsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/tenders',
    getPosTendersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pos/tenders',
    postPosTendersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pos/tenders/:id',
    getPosTendersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pos/tenders/:id',
    deletePosTendersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/pos/tenders/:id',
    patchPosTendersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
