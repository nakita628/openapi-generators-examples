import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'remote?': type('string | null').describe('Address of the remote'),
        'token?': type('string | null').describe('Shared secret between servers'),
        'name?': type('string | null').describe('Name of the shared resource'),
        'owner?': type('string | null').describe('Display name of the receiver'),
        'sharedBy?': type('string | null').describe('Display name of the sender'),
        'shareWith?': type('string | null').describe('ID of the user that receives the share'),
        'remoteId?': type('string | null').describe('ID of the remote'),
        'sharedByFederatedId?': type('string | null').describe('Federated ID of the sender'),
        'ownerFederatedId?': type('string | null').describe('Federated ID of the receiver'),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ token: 'string', remoteId: 'string' }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'token?': type('string | null').describe('Shared secret between servers'),
        'shareWith?': type('string | null').describe('ID of the user that receives the share'),
        'remoteId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('ID of the remote'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Updating permissions is not possible',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'token?': type('string | null').describe('Shared secret between servers'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('New permissions'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ 'token?': type('string | null').describe('Shared secret between servers') }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ 'token?': type('string | null').describe('Shared secret between servers') }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ 'token?': type('string | null').describe('Shared secret between servers') }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Revoking the share is not possible',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ 'token?': type('string | null').describe('Shared secret between servers') }),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ remote: 'string', owner: 'string' }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'token?': type('string | null').describe('Shared secret between servers'),
        'remote?': type('string | null').describe('Address of the remote'),
        'remote_id?': type('string | null').describe('ID of the remote'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
