import { Hono } from 'hono'
import {
  getPortingOrdersHandler,
  postPortingOrdersHandler,
  getPortingOrdersExceptionTypesHandler,
  getPortingOrdersIdHandler,
  deletePortingOrdersIdHandler,
  patchPortingOrdersIdHandler,
  postPortingOrdersIdActionsActivateHandler,
  postPortingOrdersIdActionsCancelHandler,
  postPortingOrdersIdActionsConfirmHandler,
  getPortingOrdersIdActivationJobsHandler,
  getPortingOrdersIdActivationJobsActivationJobIdHandler,
  getPortingOrdersIdCommentsHandler,
  postPortingOrdersIdCommentsHandler,
  getPortingOrdersIdLoaTemplateHandler,
} from '../routes'

export const portingOrdersHandler = new Hono()
  .get(
    '/porting_orders',
    getPortingOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/porting_orders',
    postPortingOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/porting_orders/exception_types',
    getPortingOrdersExceptionTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/porting_orders/:id',
    getPortingOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/porting_orders/:id',
    deletePortingOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/porting_orders/:id',
    patchPortingOrdersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/porting_orders/:id/actions/activate',
    postPortingOrdersIdActionsActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/porting_orders/:id/actions/cancel',
    postPortingOrdersIdActionsCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/porting_orders/:id/actions/confirm',
    postPortingOrdersIdActionsConfirmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/porting_orders/:id/activation_jobs',
    getPortingOrdersIdActivationJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/porting_orders/:id/activation_jobs/:activationJobId',
    getPortingOrdersIdActivationJobsActivationJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/porting_orders/:id/comments',
    getPortingOrdersIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/porting_orders/:id/comments',
    postPortingOrdersIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/porting_orders/:id/loa_template',
    getPortingOrdersIdLoaTemplateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
