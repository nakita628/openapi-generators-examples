import { Hono } from 'hono'
import {
  getV1EnCoreWebSmIndexHandler,
  postV1EnCoreWebSmDependenciesHandler,
  postV1EnCoreWebSmEntitiesHandler,
  postV1EnCoreWebSmSentenceDependenciesHandler,
  getV1EnCoreWebSmVersionHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/en_core_web_sm/',
    getV1EnCoreWebSmIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/en_core_web_sm/dependencies',
    postV1EnCoreWebSmDependenciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/en_core_web_sm/entities',
    postV1EnCoreWebSmEntitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/en_core_web_sm/sentence-dependencies',
    postV1EnCoreWebSmSentenceDependenciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/en_core_web_sm/version',
    getV1EnCoreWebSmVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
