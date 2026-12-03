import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  autoRenew: v.boolean(),
                  cns: v.array(v.string()),
                  createdAt: v.number(),
                  expiresAt: v.number(),
                  id: v.string(),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        ca: v.pipe(v.string(), v.description('The certificate authority')),
        cert: v.pipe(v.string(), v.description('The certificate')),
        key: v.pipe(v.string(), v.description('The certificate key')),
        skipValidation: v.optional(
          v.pipe(v.boolean(), v.description('Skip validation of the certificate')),
        ),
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
                v.object({
                  autoRenew: v.boolean(),
                  cns: v.array(v.string()),
                  createdAt: v.number(),
                  expiresAt: v.number(),
                  id: v.string(),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          cns: v.pipe(
            v.array(v.string()),
            v.description('The common names the cert should be issued for'),
          ),
        }),
      ),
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
                v.object({
                  autoRenew: v.boolean(),
                  cns: v.array(v.string()),
                  createdAt: v.number(),
                  expiresAt: v.number(),
                  id: v.string(),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.description('The cert id')) })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    describeRoute({
      description: 'Remove cert',
      operationId: 'removeCert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove cert',
      tags: ['certs'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The cert id to remove')) }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
