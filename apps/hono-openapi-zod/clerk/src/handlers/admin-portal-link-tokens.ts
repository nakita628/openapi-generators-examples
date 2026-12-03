import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  object: z.literal('admin_portal_link_token'),
                  id: z
                    .string()
                    .regex(/^aplt_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
                  admin_portal_link_id: z
                    .string()
                    .regex(/^apl_\w{27}$/)
                    .meta({
                      description: 'The origin-level admin_portal_link this token was issued for.',
                      examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
                    }),
                  instance_id: z
                    .string()
                    .regex(/^ins_\w{27}$/)
                    .meta({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  organization_id: z
                    .string()
                    .regex(/^org_\w{27}$/)
                    .nullable()
                    .meta({
                      description:
                        'Optional. Present only when the link is scoped to an existing org.',
                      examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                    }),
                  it_contact_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Optional opaque reference to the IT contact associated with this link.',
                      examples: ['usr_abc123'],
                    }),
                  scopes: z
                    .array(z.string())
                    .nullable()
                    .meta({
                      description: 'Caller-provided scopes for this token.',
                      examples: [['admin_portal:read']],
                    }),
                  token: z
                    .string()
                    .meta({
                      description:
                        'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
                      examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
                    }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description: 'The timestamp for when the token will expire, in milliseconds.',
                      examples: [1716883200000],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description: 'The timestamp for when the token was created, in milliseconds.',
                      examples: [1716883200000],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the token was last updated, in milliseconds.',
                      examples: [1716883200000],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
      z.strictObject({
        organization_id: z
          .string()
          .regex(/^org_\w{27}$/)
          .exactOptional(),
        it_contact_id: z.string().min(1).exactOptional(),
        scopes: z.array(z.string().min(1)).exactOptional(),
        seconds_until_expiration: z.int().positive().max(86400).default(3600).exactOptional(),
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
                z.strictObject({
                  object: z.literal('admin_portal_link_token'),
                  id: z
                    .string()
                    .regex(/^aplt_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
                  admin_portal_link_id: z
                    .string()
                    .regex(/^apl_\w{27}$/)
                    .meta({
                      description: 'The origin-level admin_portal_link this token was issued for.',
                      examples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
                    }),
                  instance_id: z
                    .string()
                    .regex(/^ins_\w{27}$/)
                    .meta({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  organization_id: z
                    .string()
                    .regex(/^org_\w{27}$/)
                    .nullable()
                    .meta({
                      description:
                        'Optional. Present only when the link is scoped to an existing org.',
                      examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                    }),
                  it_contact_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Optional opaque reference to the IT contact associated with this link.',
                      examples: ['usr_abc123'],
                    }),
                  scopes: z
                    .array(z.string())
                    .nullable()
                    .meta({
                      description: 'Caller-provided scopes for this token.',
                      examples: [['admin_portal:read']],
                    }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description: 'The timestamp for when the token will expire, in milliseconds.',
                      examples: [1716883200000],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description: 'The timestamp for when the token was created, in milliseconds.',
                      examples: [1716883200000],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the token was last updated, in milliseconds.',
                      examples: [1716883200000],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
      z.object({ adminPortalLinkTokenID: z.string().regex(/^aplt_[0-9A-Fa-f]{32}$/) }),
    ),
    validator('json', z.strictObject({ revocation_reason: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
