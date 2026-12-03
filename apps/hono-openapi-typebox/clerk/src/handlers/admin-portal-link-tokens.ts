import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    describeRoute({
      operationId: 'createAdminPortalLinkToken',
      summary: 'Create an Admin Portal Link Token',
      tags: ['Admin Portal Link Tokens'],
      responses: {
        '201': {
          description: '201 Created',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('admin_portal_link_token'),
                      id: Type.String({
                        pattern: '^aplt_[0-9A-Fa-f]{32}$',
                        examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'],
                      }),
                      admin_portal_link_id: Type.String({
                        pattern: '^apl_\\w{27}$',
                        description:
                          'The origin-level admin_portal_link this token was issued for.',
                        examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
                      }),
                      instance_id: Type.String({
                        pattern: '^ins_\\w{27}$',
                        examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      organization_id: Type.Union([
                        Type.String({
                          pattern: '^org_\\w{27}$',
                          description:
                            'Optional. Present only when the link is scoped to an existing org.',
                          examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      it_contact_id: Type.Union([
                        Type.String({
                          description:
                            'Optional opaque reference to the IT contact associated with this link.',
                          examples: ['usr_abc123'],
                        }),
                        Type.Null(),
                      ]),
                      scopes: Type.Union([
                        Type.Array(Type.String(), {
                          description: 'Caller-provided scopes for this token.',
                          examples: [['admin_portal:read']],
                        }),
                        Type.Null(),
                      ]),
                      token: Type.String({
                        description:
                          'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
                        examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
                      }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token will expire, in milliseconds.',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the token was created, in milliseconds.',
                        examples: [1716883200000],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds.',
                        examples: [1716883200000],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401 Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403 Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: '409 Conflict',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            organization_id: Type.Optional(Type.String({ pattern: '^org_\\w{27}$' })),
            it_contact_id: Type.Optional(Type.String({ minLength: 1 })),
            scopes: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
            seconds_until_expiration: Type.Optional(
              Type.Integer({ exclusiveMinimum: 0, maximum: 86400, default: 3600 }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    describeRoute({
      operationId: 'revokeAdminPortalLinkToken',
      summary: 'Revoke an Admin Portal Link Token',
      tags: ['Admin Portal Link Tokens'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('admin_portal_link_token'),
                      id: Type.String({
                        pattern: '^aplt_[0-9A-Fa-f]{32}$',
                        examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'],
                      }),
                      admin_portal_link_id: Type.String({
                        pattern: '^apl_\\w{27}$',
                        description:
                          'The origin-level admin_portal_link this token was issued for.',
                        examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
                      }),
                      instance_id: Type.String({
                        pattern: '^ins_\\w{27}$',
                        examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      organization_id: Type.Union([
                        Type.String({
                          pattern: '^org_\\w{27}$',
                          description:
                            'Optional. Present only when the link is scoped to an existing org.',
                          examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      it_contact_id: Type.Union([
                        Type.String({
                          description:
                            'Optional opaque reference to the IT contact associated with this link.',
                          examples: ['usr_abc123'],
                        }),
                        Type.Null(),
                      ]),
                      scopes: Type.Union([
                        Type.Array(Type.String(), {
                          description: 'Caller-provided scopes for this token.',
                          examples: [['admin_portal:read']],
                        }),
                        Type.Null(),
                      ]),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token will expire, in milliseconds.',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the token was created, in milliseconds.',
                        examples: [1716883200000],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds.',
                        examples: [1716883200000],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: '401 Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403 Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ adminPortalLinkTokenID: Type.String({ pattern: '^aplt_[0-9A-Fa-f]{32}$' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { revocation_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
