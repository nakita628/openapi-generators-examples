import { Hono } from 'hono'
import {
  getProductmoduleHandler,
  postProductmoduleHandler,
  getProductmoduleProductModuleNumberHandler,
  postProductmoduleProductModuleNumberHandler,
  deleteProductmoduleProductModuleNumberHandler,
} from '../routes'

export const productmoduleHandler = new Hono()
  .get(
    '/productmodule',
    getProductmoduleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/productmodule',
    postProductmoduleHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/productmodule/:productModuleNumber',
    getProductmoduleProductModuleNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/productmodule/:productModuleNumber',
    postProductmoduleProductModuleNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/productmodule/:productModuleNumber',
    deleteProductmoduleProductModuleNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
