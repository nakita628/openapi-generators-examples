import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        name: v.pipe(v.string(), v.description('JWT template name')),
        claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
        lifetime: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('JWT lifetime'),
          ),
        ),
        allowed_clock_skew: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
            v.description('JWT allowed clock skew'),
          ),
        ),
        custom_signing_key: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a custom signing key/algorithm is also provided for this template',
            ),
          ),
        ),
        signing_algorithm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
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
    validator('param', v.object({ template_id: v.string() })),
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
    validator('param', v.object({ template_id: v.string() })),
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
    validator('param', v.object({ template_id: v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('JWT template name')),
        claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
        lifetime: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('JWT lifetime'),
          ),
        ),
        allowed_clock_skew: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
            v.description('JWT allowed clock skew'),
          ),
        ),
        custom_signing_key: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a custom signing key/algorithm is also provided for this template',
            ),
          ),
        ),
        signing_algorithm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
