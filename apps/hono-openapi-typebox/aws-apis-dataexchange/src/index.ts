import { Hono } from 'hono'
import {
  tagsHandler,
  v1Handler,
  v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', tagsHandler)
  .route('/', v1Handler)
  .route(
    '/',
    v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler,
  )

export default app
