import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/cloud/shares',
    describeRoute({
      operationId: 'request_handler-create-share',
      summary: 'create a new share',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share created successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Name of the shared resource' })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the receiver' })
          .exactOptional(),
        sharedBy: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the sender' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
        sharedByFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the sender' })
          .exactOptional(),
        ownerFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the receiver' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/reshare',
    describeRoute({
      operationId: 'request_handler-re-share',
      summary: 'create re-share on behalf of another user',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Remote share returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ token: z.string(), remoteId: z.string() }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Re-sharing is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(0n)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/permissions',
    describeRoute({
      operationId: 'request_handler-update-permissions',
      summary: 'Update share information to keep federated re-shares in sync.',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Permissions updated successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Updating permissions is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/accept',
    describeRoute({
      operationId: 'request_handler-accept-share',
      summary: 'accept server-to-server share',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share accepted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/decline',
    describeRoute({
      operationId: 'request_handler-decline-share',
      summary: 'decline server-to-server share',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share declined successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/unshare',
    describeRoute({
      operationId: 'request_handler-unshare',
      summary: 'remove server-to-server share if it was unshared by the owner',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share unshared successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/revoke',
    describeRoute({
      operationId: 'request_handler-revoke',
      summary: 'federated share was revoked, either by the owner or the re-sharer',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share revoked successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Revoking the share is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/cloud/shares/:id/move',
    describeRoute({
      operationId: 'request_handler-move',
      summary: 'change the owner of a server-to-server share',
      tags: ['request_handler'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share moved successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ remote: z.string(), owner: z.string() }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Moving share is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        remote_id: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
