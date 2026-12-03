import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from '../components'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/heartbeat',
    describeRoute({
      operationId: 'heartbeat-heartbeat',
      summary: 'Keep the status alive',
      tags: ['heartbeat'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Status successfully updated',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
              ),
            },
          },
        },
        '204': { description: 'User has no status to keep alive' },
        '400': {
          description: 'Invalid status to update',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator('json', z.object({ status: z.string().meta({ description: 'Only online, away' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/predefined_statuses',
    describeRoute({
      operationId: 'predefined_status-find-all',
      summary: 'Get all predefined messages',
      tags: ['predefined_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Predefined statuses returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(PredefinedSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/statuses',
    describeRoute({
      operationId: 'statuses-find-all',
      summary: 'Find statuses of users',
      description:
        'Prefer $lastId over $offset: it does not require the database to scan and discard every preceding row on every call.',
      tags: ['statuses'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Statuses returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PublicSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64().min(0n)).nullable().default(null),
          )
          .exactOptional(),
        lastId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64().min(0n)).nullable().default(null),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/statuses/:userId',
    describeRoute({
      operationId: 'statuses-find',
      summary: 'Find the status of a user',
      tags: ['statuses'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Status returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PublicSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'The user was not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/user_status/api/v1/user_status',
    describeRoute({
      operationId: 'user_status-get-status',
      summary: 'Get the status of the current user',
      tags: ['user_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The status was found successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'The user was not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/status',
    describeRoute({
      operationId: 'user_status-set-status',
      summary: 'Update the status type of the current user',
      tags: ['user_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The status was updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The status type is invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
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
      z.object({ statusType: z.string().meta({ description: 'The new status type' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/predefined',
    describeRoute({
      operationId: 'user_status-set-predefined-message',
      summary: 'Set the message to a predefined message for the current user',
      tags: ['user_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The message was updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The clearAt or message-id is invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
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
        messageId: z.string().meta({ description: 'ID of the predefined message' }),
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'When the message should be cleared' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/custom',
    describeRoute({
      operationId: 'user_status-set-custom-message',
      summary: 'Set the message to a custom message for the current user',
      tags: ['user_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The message was updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'The clearAt or icon is invalid or the message is too long',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'No status for the current user',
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
        statusIcon: z
          .string()
          .nullable()
          .meta({ description: 'Icon of the status' })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({ description: 'Message of the status' })
          .exactOptional(),
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'When the message should be cleared' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message',
    describeRoute({
      operationId: 'user_status-clear-message',
      summary: 'Clear the message of the current user',
      tags: ['user_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Message cleared successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/:messageId',
    describeRoute({
      operationId: 'user_status-revert-status',
      summary: 'Revert the status to the previous status',
      tags: ['user_status'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Status reverted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.union([PrivateSchema, z.array(z.any()).max(0)]),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ messageId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
