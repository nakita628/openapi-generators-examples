import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'JWT template name' }),
        claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
        lifetime: z
          .int()
          .min(30)
          .max(315360000)
          .nullable()
          .meta({ description: 'JWT lifetime' })
          .exactOptional(),
        allowed_clock_skew: z
          .int()
          .min(0)
          .max(300)
          .nullable()
          .meta({ description: 'JWT allowed clock skew' })
          .exactOptional(),
        custom_signing_key: z
          .boolean()
          .meta({
            description:
              'Whether a custom signing key/algorithm is also provided for this template',
          })
          .exactOptional(),
        signing_algorithm: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
        signing_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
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
    validator('param', z.object({ template_id: z.string() })),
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
    validator('param', z.object({ template_id: z.string() })),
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
    validator('param', z.object({ template_id: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'JWT template name' }),
        claims: z.object({}).meta({ description: 'JWT template claims in JSON format' }),
        lifetime: z
          .int()
          .min(30)
          .max(315360000)
          .nullable()
          .meta({ description: 'JWT lifetime' })
          .exactOptional(),
        allowed_clock_skew: z
          .int()
          .min(0)
          .max(300)
          .nullable()
          .meta({ description: 'JWT allowed clock skew' })
          .exactOptional(),
        custom_signing_key: z
          .boolean()
          .meta({
            description:
              'Whether a custom signing key/algorithm is also provided for this template',
          })
          .exactOptional(),
        signing_algorithm: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
        signing_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
