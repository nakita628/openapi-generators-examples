import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CertificateDataSchema,
  CertificateGenerationRequestSchema,
  CertificateKeyPairSchema,
  CertificateKeyPairRequestSchema,
  KeyTypeEnumSchema,
  PaginatedCertificateKeyPairListSchema,
  PatchedCertificateKeyPairRequestSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const cryptoHandler = new Hono()
  .get(
    '/crypto/certificatekeypairs/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_list',
      description: 'CertificateKeyPair Viewset',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedCertificateKeyPairListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'has_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'key_type?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(KeyTypeEnumSchema).array(),
          )
          .describe(
            "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
          ),
        'managed?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crypto/certificatekeypairs/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_create',
      description: 'CertificateKeyPair Viewset',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CertificateKeyPairSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', CertificateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_retrieve',
      description: 'CertificateKeyPair Viewset',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateKeyPairSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crypto/certificatekeypairs/:kp_uuid/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_update',
      description: 'CertificateKeyPair Viewset',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateKeyPairSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    validator('json', CertificateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crypto/certificatekeypairs/:kp_uuid/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_destroy',
      description: 'CertificateKeyPair Viewset',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crypto/certificatekeypairs/:kp_uuid/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_partial_update',
      description: 'CertificateKeyPair Viewset',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateKeyPairSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    validator('json', PatchedCertificateKeyPairRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/used_by/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/view_certificate/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_view_certificate_retrieve',
      description: 'Return certificate-key pairs certificate and log access',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateDataSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    validator(
      'query',
      type({
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/view_private_key/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_view_private_key_retrieve',
      description: 'Return certificate-key pairs private key and log access',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateDataSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ kp_uuid: 'string.uuid' })),
    validator(
      'query',
      type({
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crypto/certificatekeypairs/generate/',
    describeRoute({
      operationId: 'crypto_certificatekeypairs_generate_create',
      description: 'Generate a new, self-signed certificate-key pair',
      tags: ['crypto'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateKeyPairSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', CertificateGenerationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
