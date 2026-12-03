import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'JWT template name' }),
          claims: Schema.Struct({}).annotate({ description: 'JWT template claims in JSON format' }),
          lifetime: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(315360000),
              ),
            ).annotate({ description: 'JWT lifetime' }),
          ),
          allowed_clock_skew: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(300),
              ),
            ).annotate({ description: 'JWT allowed clock skew' }),
          ),
          custom_signing_key: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a custom signing key/algorithm is also provided for this template',
            }),
          ),
          signing_algorithm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
          signing_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'JWT template name' }),
          claims: Schema.Struct({}).annotate({ description: 'JWT template claims in JSON format' }),
          lifetime: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(315360000),
              ),
            ).annotate({ description: 'JWT lifetime' }),
          ),
          allowed_clock_skew: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(300),
              ),
            ).annotate({ description: 'JWT allowed clock skew' }),
          ),
          custom_signing_key: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a custom signing key/algorithm is also provided for this template',
            }),
          ),
          signing_algorithm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
          signing_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
