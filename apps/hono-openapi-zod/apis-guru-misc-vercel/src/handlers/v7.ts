import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  autoRenew: z.boolean(),
                  cns: z.array(z.string()),
                  createdAt: z.number(),
                  expiresAt: z.number(),
                  id: z.string(),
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
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        ca: z.string().meta({ description: 'The certificate authority' }),
        cert: z.string().meta({ description: 'The certificate' }),
        key: z.string().meta({ description: 'The certificate key' }),
        skipValidation: z
          .boolean()
          .meta({ description: 'Skip validation of the certificate' })
          .exactOptional(),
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
                z.object({
                  autoRenew: z.boolean(),
                  cns: z.array(z.string()),
                  createdAt: z.number(),
                  expiresAt: z.number(),
                  id: z.string(),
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
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        cns: z
          .array(z.string())
          .meta({ description: 'The common names the cert should be issued for' })
          .exactOptional(),
      }),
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
                z.object({
                  autoRenew: z.boolean(),
                  cns: z.array(z.string()),
                  createdAt: z.number(),
                  expiresAt: z.number(),
                  id: z.string(),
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
    validator('param', z.object({ id: z.string().meta({ description: 'The cert id' }) })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    describeRoute({
      description: 'Remove cert',
      operationId: 'removeCert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
    validator('param', z.object({ id: z.string().meta({ description: 'The cert id to remove' }) })),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
