import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, ErrorLimitSchema, LegalAgreementSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/agreements',
  describeRoute({
    operationId: 'get',
    responses: {
      '200': {
        content: {
          'application/javascript': { schema: resolver(type(LegalAgreementSchema).array()) },
          'application/json': { schema: resolver(type(LegalAgreementSchema).array()) },
          'application/xml': { schema: resolver(type(LegalAgreementSchema).array()) },
          'text/javascript': { schema: resolver(type(LegalAgreementSchema).array()) },
          'text/xml': { schema: resolver(type(LegalAgreementSchema).array()) },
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
    type({
      keys: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  validator(
    'header',
    type({
      'x-private-label-id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'x-market-id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
