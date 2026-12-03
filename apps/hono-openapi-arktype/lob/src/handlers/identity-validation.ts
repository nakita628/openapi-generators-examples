import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import {
  IdentityValidationWritableSchema,
  IdentityValidationErrorResponse,
  IdentityValidationResponse,
} from '../components'

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  describeRoute({
    operationId: 'identity_validation',
    summary: 'Identity Validation',
    description: 'Validates whether a given name is associated with an address.',
    tags: ['Identity Validation'],
    responses: { '200': IdentityValidationResponse, default: IdentityValidationErrorResponse },
  }),
  validator('json', IdentityValidationWritableSchema),
  validator('form', IdentityValidationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
