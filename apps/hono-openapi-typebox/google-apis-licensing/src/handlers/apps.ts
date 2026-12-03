import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptySchema,
  LicenseAssignmentSchema,
  LicenseAssignmentInsertSchema,
  LicenseAssignmentListSchema,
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

export const appsHandler = new Hono()
  .post(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user',
    describeRoute({
      description: 'Assign a license.',
      operationId: 'licensing.licenseAssignments.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseAssignmentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String(), skuId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseAssignmentInsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description: "Get a specific user's license by product SKU.",
      operationId: 'licensing.licenseAssignments.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseAssignmentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ productId: Type.String(), skuId: Type.String(), userId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description: "Reassign a user's product SKU with a different SKU in the same product.",
      operationId: 'licensing.licenseAssignments.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseAssignmentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ productId: Type.String(), skuId: Type.String(), userId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description: 'Revoke a license.',
      operationId: 'licensing.licenseAssignments.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ productId: Type.String(), skuId: Type.String(), userId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description:
        "Reassign a user's product SKU with a different SKU in the same product. This method supports patch semantics.",
      operationId: 'licensing.licenseAssignments.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseAssignmentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ productId: Type.String(), skuId: Type.String(), userId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/licensing/v1/product/:productId/sku/:skuId/users',
    describeRoute({
      description: 'List all users assigned licenses for a specific product SKU.',
      operationId: 'licensing.licenseAssignments.listForProductAndSku',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LicenseAssignmentListSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ productId: Type.String(), skuId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          customerId: Type.String(),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/licensing/v1/product/:productId/users',
    describeRoute({
      description: 'List all users assigned licenses for a specific product SKU.',
      operationId: 'licensing.licenseAssignments.listForProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LicenseAssignmentListSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ productId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          customerId: Type.String(),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
