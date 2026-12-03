import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, ErrorLimitSchema, LegalAgreementSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  describeRoute({
    operationId: 'get',
    responses: {
      '200': {
        content: {
          'application/javascript': { schema: resolver(z.array(LegalAgreementSchema)) },
          'application/json': { schema: resolver(z.array(LegalAgreementSchema)) },
          'application/xml': { schema: resolver(z.array(LegalAgreementSchema)) },
          'text/javascript': { schema: resolver(z.array(LegalAgreementSchema)) },
          'text/xml': { schema: resolver(z.array(LegalAgreementSchema)) },
        },
        description: 'Request was successful',
      },
      '400': {
        content: {
          'application/javascript': { schema: resolver(ErrorSchema) },
          'application/json': { schema: resolver(ErrorSchema) },
          'application/xml': { schema: resolver(ErrorSchema) },
          'text/javascript': { schema: resolver(ErrorSchema) },
          'text/xml': { schema: resolver(ErrorSchema) },
        },
        description: 'Request was malformed',
      },
      '401': {
        content: {
          'application/javascript': { schema: resolver(ErrorSchema) },
          'application/json': { schema: resolver(ErrorSchema) },
          'application/xml': { schema: resolver(ErrorSchema) },
          'text/javascript': { schema: resolver(ErrorSchema) },
          'text/xml': { schema: resolver(ErrorSchema) },
        },
        description: 'Authentication info not sent or invalid',
      },
      '403': {
        content: {
          'application/javascript': { schema: resolver(ErrorSchema) },
          'application/json': { schema: resolver(ErrorSchema) },
          'application/xml': { schema: resolver(ErrorSchema) },
          'text/javascript': { schema: resolver(ErrorSchema) },
          'text/xml': { schema: resolver(ErrorSchema) },
        },
        description: 'Authenticated user is not allowed access',
      },
      '429': {
        content: {
          'application/javascript': { schema: resolver(ErrorLimitSchema) },
          'application/json': { schema: resolver(ErrorLimitSchema) },
          'application/xml': { schema: resolver(ErrorLimitSchema) },
          'text/javascript': { schema: resolver(ErrorLimitSchema) },
          'text/xml': { schema: resolver(ErrorLimitSchema) },
        },
        description: 'Too many requests received within interval',
      },
      '500': {
        content: {
          'application/javascript': { schema: resolver(ErrorSchema) },
          'application/json': { schema: resolver(ErrorSchema) },
          'application/xml': { schema: resolver(ErrorSchema) },
          'text/javascript': { schema: resolver(ErrorSchema) },
          'text/xml': { schema: resolver(ErrorSchema) },
        },
        description: 'Internal server error',
      },
    },
    summary: 'Retrieve Legal Agreements for provided agreements keys',
    tags: ['v1'],
  }),
  validator(
    'query',
    z.object({
      keys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  ),
  validator(
    'header',
    z.object({
      'x-private-label-id': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-market-id': z.string().default('en-US').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
