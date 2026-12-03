import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator('json', Schema.toStandardSchemaV1(IdentityValidationWritableSchema)),
  validator('form', Schema.toStandardSchemaV1(IdentityValidationWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
