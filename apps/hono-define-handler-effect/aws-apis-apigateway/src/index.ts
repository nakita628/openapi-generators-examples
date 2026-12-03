import { Hono } from 'hono'
import {
  accountHandler,
  apikeysHandler,
  apikeysModeImportFormatHandler,
  clientcertificatesHandler,
  domainnamesHandler,
  restapisHandler,
  restapisModeImportHandler,
  sdktypesHandler,
  tagsHandler,
  usageplansHandler,
  vpclinksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', apikeysHandler)
  .route('/', apikeysModeImportFormatHandler)
  .route('/', clientcertificatesHandler)
  .route('/', domainnamesHandler)
  .route('/', restapisHandler)
  .route('/', restapisModeImportHandler)
  .route('/', sdktypesHandler)
  .route('/', tagsHandler)
  .route('/', usageplansHandler)
  .route('/', vpclinksHandler)

export default app
