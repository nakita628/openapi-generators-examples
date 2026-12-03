import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, ErrorLimitSchema, LegalAgreementSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  describeRoute({
    operationId: 'get',
    responses: {
      '200': {
        content: {
          'application/javascript': { schema: resolver(v.array(LegalAgreementSchema)) },
          'application/json': { schema: resolver(v.array(LegalAgreementSchema)) },
          'application/xml': { schema: resolver(v.array(LegalAgreementSchema)) },
          'text/javascript': { schema: resolver(v.array(LegalAgreementSchema)) },
          'text/xml': { schema: resolver(v.array(LegalAgreementSchema)) },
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
    v.object({
      keys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      'x-private-label-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-market-id': v.optional(v.string(), 'en-US'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
