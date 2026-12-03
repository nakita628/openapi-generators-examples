import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  object: v.literal('admin_portal_link_token'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
                  ),
                  admin_portal_link_id: v.pipe(
                    v.pipe(v.string(), v.regex(/^apl_\w{27}$/)),
                    v.description('The origin-level admin_portal_link this token was issued for.'),
                    v.metadata({ examples: ['apl_3beecc9c60adb5f9b850e91a8d2'] }),
                  ),
                  instance_id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ins_\w{27}$/)),
                    v.metadata({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  organization_id: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
                    v.description(
                      'Optional. Present only when the link is scoped to an existing org.',
                    ),
                    v.metadata({ examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  it_contact_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Optional opaque reference to the IT contact associated with this link.',
                    ),
                    v.metadata({ examples: ['usr_abc123'] }),
                  ),
                  scopes: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description('Caller-provided scopes for this token.'),
                    v.metadata({ examples: [['admin_portal:read']] }),
                  ),
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
                    ),
                    v.metadata({ examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description('The timestamp for when the token will expire, in milliseconds.'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description('The timestamp for when the token was created, in milliseconds.'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the token was last updated, in milliseconds.',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: '401 Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '403': {
          description: '403 Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '409': {
          description: '409 Conflict',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.strictObject({
        organization_id: v.optional(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
        it_contact_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        scopes: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        seconds_until_expiration: v.optional(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(86400)),
          3600,
        ),
      }),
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
                v.strictObject({
                  object: v.literal('admin_portal_link_token'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
                  ),
                  admin_portal_link_id: v.pipe(
                    v.pipe(v.string(), v.regex(/^apl_\w{27}$/)),
                    v.description('The origin-level admin_portal_link this token was issued for.'),
                    v.metadata({ examples: ['apl_3beecc9c60adb5f9b850e91a8d2'] }),
                  ),
                  instance_id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ins_\w{27}$/)),
                    v.metadata({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  organization_id: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
                    v.description(
                      'Optional. Present only when the link is scoped to an existing org.',
                    ),
                    v.metadata({ examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  it_contact_id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Optional opaque reference to the IT contact associated with this link.',
                    ),
                    v.metadata({ examples: ['usr_abc123'] }),
                  ),
                  scopes: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description('Caller-provided scopes for this token.'),
                    v.metadata({ examples: [['admin_portal:read']] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description('The timestamp for when the token will expire, in milliseconds.'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description('The timestamp for when the token was created, in milliseconds.'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the token was last updated, in milliseconds.',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: '401 Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '403': {
          description: '403 Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ adminPortalLinkTokenID: v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)) }),
    ),
    validator('json', v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
