import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import {
  ExtensionSettingsResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  RateLimitedResponse,
} from '../components'

export const miscHandler = new Hono()
  .get(
    '/misc/refreshExtensionSettings',
    describeRoute({
      operationId: 'miscRefreshExtensionSettings',
      summary: 'Get browser extension connection settings',
      responses: {
        '200': ExtensionSettingsResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/misc/refreshExtensionSettings',
    describeRoute({
      operationId: 'miscRefreshExtensionSettingsPost',
      summary: 'Get browser extension connection settings (POST variant)',
      responses: {
        '200': ExtensionSettingsResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
