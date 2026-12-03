import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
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
  validator('header', v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) }))),
  validator('json', IntlVerificationWritableSchema),
  validator('form', IntlVerificationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
