import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          paginated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'JWT template name' }),
          claims: Type.Object({}, { description: 'JWT template claims in JSON format' }),
          lifetime: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 30, maximum: 315360000, description: 'JWT lifetime' }),
              Type.Null(),
            ]),
          ),
          allowed_clock_skew: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 0, maximum: 300, description: 'JWT allowed clock skew' }),
              Type.Null(),
            ]),
          ),
          custom_signing_key: Type.Optional(
            Type.Boolean({
              description:
                'Whether a custom signing key/algorithm is also provided for this template',
            }),
          ),
          signing_algorithm: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
              }),
              Type.Null(),
            ]),
          ),
          signing_key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'JWT template name' }),
          claims: Type.Object({}, { description: 'JWT template claims in JSON format' }),
          lifetime: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 30, maximum: 315360000, description: 'JWT lifetime' }),
              Type.Null(),
            ]),
          ),
          allowed_clock_skew: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 0, maximum: 300, description: 'JWT allowed clock skew' }),
              Type.Null(),
            ]),
          ),
          custom_signing_key: Type.Optional(
            Type.Boolean({
              description:
                'Whether a custom signing key/algorithm is also provided for this template',
            }),
          ),
          signing_algorithm: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
              }),
              Type.Null(),
            ]),
          ),
          signing_key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
