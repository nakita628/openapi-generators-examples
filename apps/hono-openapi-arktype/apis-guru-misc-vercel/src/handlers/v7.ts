import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    describeRoute({
      description: 'Upload a cert',
      operationId: 'uploadCert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  autoRenew: 'boolean',
                  cns: 'string[]',
                  createdAt: 'number',
                  expiresAt: 'number',
                  id: 'string',
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'This feature is only available for Enterprise customers.\nThis feature is optionally available for advanced use cases. Contact Sales: https://vercel.com/contact/sales',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Upload a cert',
      tags: ['certs'],
    }),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        ca: type('string').describe('The certificate authority'),
        cert: type('string').describe('The certificate'),
        key: type('string').describe('The certificate key'),
        'skipValidation?': type('boolean').describe('Skip validation of the certificate'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v7/certs',
    describeRoute({
      description: 'Issue a new cert',
      operationId: 'issueCert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  autoRenew: 'boolean',
                  cns: 'string[]',
                  createdAt: 'number',
                  expiresAt: 'number',
                  id: 'string',
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '429': { description: '' },
        '449': { description: '' },
        '500': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Issue a new cert',
      tags: ['certs'],
    }),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({ 'cns?': type('string[]').describe('The common names the cert should be issued for') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/certs/:id',
    describeRoute({
      description: 'Get cert by id',
      operationId: 'getCertById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  autoRenew: 'boolean',
                  cns: 'string[]',
                  createdAt: 'number',
                  expiresAt: 'number',
                  id: 'string',
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get cert by id',
      tags: ['certs'],
    }),
    validator('param', type({ id: type('string').describe('The cert id') })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    describeRoute({
      description: 'Remove cert',
      operationId: 'removeCert',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove cert',
      tags: ['certs'],
    }),
    validator('param', type({ id: type('string').describe('The cert id to remove') })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
