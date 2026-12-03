import { Hono } from 'hono'
import {
  getCredentialsGoogleSheetsConsentUrlHandler,
  getCredentialsGoogleSheetsCallbackHandler,
} from '../routes'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    getCredentialsGoogleSheetsConsentUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credentials/google-sheets/callback',
    getCredentialsGoogleSheetsCallbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
