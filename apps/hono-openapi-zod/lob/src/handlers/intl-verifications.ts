import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MultipleComponentsIntlSchema,
  SingleLineAddressIntlSchema,
  IntlVerificationWritableSchema,
  IntlVerificationsErrorResponse,
  IntlVerificationsResponse,
} from '../components'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  describeRoute({
    operationId: 'intl_verification',
    summary: 'Single Verify',
    description:
      'Verify an international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
    tags: ['Intl Verifications'],
    responses: { '200': IntlVerificationsResponse, default: IntlVerificationsErrorResponse },
  }),
  validator('header', z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() })),
  validator('json', IntlVerificationWritableSchema),
  validator('form', z.union([MultipleComponentsIntlSchema, SingleLineAddressIntlSchema])),
  (c) => { throw new Error('Not implemented') },
)
