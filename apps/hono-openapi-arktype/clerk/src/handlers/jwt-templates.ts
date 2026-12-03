import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  PaymentRequiredResponse,
  JWTTemplateListResponse,
  JWTTemplateResponse,
} from '../components'

export const jwtTemplatesHandler = new Hono()
  .get(
    '/jwt_templates',
    describeRoute({
      operationId: 'ListJWTTemplates',
      summary: 'List all templates',
      tags: ['JWT Templates'],
      responses: { '200': JWTTemplateListResponse },
    }),
    validator(
      'query',
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jwt_templates',
    describeRoute({
      operationId: 'CreateJWTTemplate',
      summary: 'Create a JWT template',
      description: 'Create a new JWT template',
      tags: ['JWT Templates'],
      responses: {
        '200': JWTTemplateResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      type({
        name: type('string').describe('JWT template name'),
        claims: type({}).describe('JWT template claims in JSON format'),
        'lifetime?': type('number.integer >= 30 & number.integer <= 315360000 | null').describe(
          'JWT lifetime',
        ),
        'allowed_clock_skew?': type('number.integer >= 0 & number.integer <= 300 | null').describe(
          'JWT allowed clock skew',
        ),
        'custom_signing_key?': type('boolean').describe(
          'Whether a custom signing key/algorithm is also provided for this template',
        ),
        'signing_algorithm?': type('string | null').describe(
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
        'signing_key?': type('string | null').describe(
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jwt_templates/:template_id',
    describeRoute({
      operationId: 'GetJWTTemplate',
      summary: 'Retrieve a template',
      description: 'Retrieve the details of a given JWT template',
      tags: ['JWT Templates'],
      responses: { '200': JWTTemplateResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jwt_templates/:template_id',
    describeRoute({
      operationId: 'DeleteJWTTemplate',
      summary: 'Delete a Template',
      description: '',
      tags: ['JWT Templates'],
      responses: {
        '200': DeletedObjectResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/jwt_templates/:template_id',
    describeRoute({
      operationId: 'UpdateJWTTemplate',
      summary: 'Update a JWT template',
      description: 'Updates an existing JWT template',
      tags: ['JWT Templates'],
      responses: {
        '200': JWTTemplateResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ template_id: 'string' })),
    validator(
      'json',
      type({
        name: type('string').describe('JWT template name'),
        claims: type({}).describe('JWT template claims in JSON format'),
        'lifetime?': type('number.integer >= 30 & number.integer <= 315360000 | null').describe(
          'JWT lifetime',
        ),
        'allowed_clock_skew?': type('number.integer >= 0 & number.integer <= 300 | null').describe(
          'JWT allowed clock skew',
        ),
        'custom_signing_key?': type('boolean').describe(
          'Whether a custom signing key/algorithm is also provided for this template',
        ),
        'signing_algorithm?': type('string | null').describe(
          'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
        'signing_key?': type('string | null').describe(
          'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
