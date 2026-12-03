import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AppPatchSchema,
  AppPkcs12Schema,
  AppResponseSchema,
  ErrorSchema,
  KeyPatchSchema,
  KeyPostSchema,
  KeyResponseSchema,
  NamespacePatchSchema,
  NamespacePostSchema,
  NamespaceResponseSchema,
  QueueSchema,
  QueueResponseSchema,
  RulePatchSchema,
  RulePostSchema,
  RuleResponseSchema,
} from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps/:app_id/keys',
    describeRoute({
      description: 'Lists the API keys associated with the application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(KeyResponseSchema)) } },
          description: 'Key list',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Lists app keys',
      tags: ['keys'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys',
    describeRoute({
      description: 'Creates an API key for the application specified.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(KeyResponseSchema) } },
          description: 'Key created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Creates a key',
      tags: ['keys'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    validator('json', KeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    describeRoute({
      description:
        'Update the API key with the specified key ID, for the application with the specified application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeyResponseSchema) } },
          description: 'Key updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Updates a key',
      tags: ['keys'],
    }),
    validator('param', v.object({ app_id: v.string(), key_id: v.string() })),
    validator('json', KeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    describeRoute({
      description:
        'Revokes the API key with the specified ID, with the Application ID. This deletes the key.',
      responses: {
        '200': { content: {}, description: 'Key revoked' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Revokes a key',
      tags: ['keys'],
    }),
    validator('param', v.object({ app_id: v.string(), key_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/namespaces',
    describeRoute({
      description: 'List the namespaces for the specified application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NamespaceResponseSchema)) } },
          description: 'Namespace list',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Lists namespaces',
      tags: ['namespaces'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/namespaces',
    describeRoute({
      description: 'Creates a namespace for the specified application ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NamespaceResponseSchema) } },
          description: 'Namespace created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Creates a namespace',
      tags: ['namespaces'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    validator('json', NamespacePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    describeRoute({
      description: 'Deletes the namespace with the specified ID, for the specified application ID.',
      responses: {
        '204': { content: {}, description: 'Namespace deleted' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Deletes a namespace',
      tags: ['namespaces'],
    }),
    validator('param', v.object({ app_id: v.string(), namespace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    describeRoute({
      description:
        'Updates the namespace with the specified ID, for the application with the specified application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NamespaceResponseSchema) } },
          description: 'Namespace updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Updates a namespace',
      tags: ['namespaces'],
    }),
    validator('param', v.object({ app_id: v.string(), namespace_id: v.string() })),
    validator('json', NamespacePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/queues',
    describeRoute({
      description: 'Lists the queues associated with the specified application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(QueueResponseSchema)) } },
          description: 'Queue list',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '503 Service unavailable',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Lists queues',
      tags: ['queues'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/queues',
    describeRoute({
      description:
        'Creates a queue for the application specified by application ID. The properties for the queue to be created are specified in the request body.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(QueueResponseSchema) } },
          description: 'Queue created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Creates a queue',
      tags: ['queues'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    validator('json', QueueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    describeRoute({
      description:
        'Delete the queue with the specified queue name, from the application with the specified application ID.',
      responses: {
        '204': { content: {}, description: 'Queue deleted' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: '503 Service unavailable',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Deletes a queue',
      tags: ['queues'],
    }),
    validator('param', v.object({ app_id: v.string(), queue_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules',
    describeRoute({
      description: 'Lists the rules for the application specified by the application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RuleResponseSchema)) } },
          description: 'Reactor rule list',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Lists Reactor rules',
      tags: ['rules'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/rules',
    describeRoute({
      description: 'Creates a rule for the application with the specified application ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RuleResponseSchema) } },
          description: 'Reactor rule created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Creates a Reactor rule',
      tags: ['rules'],
    }),
    validator('param', v.object({ app_id: v.string() })),
    validator('json', RulePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    describeRoute({
      description:
        'Returns the rule specified by the rule ID, for the application specified by application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RuleResponseSchema) } },
          description: 'Reactor rule',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Gets a reactor rule by rule ID',
      tags: ['rules'],
    }),
    validator('param', v.object({ app_id: v.string(), rule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    describeRoute({
      responses: {
        '204': { content: {}, description: 'Reactor rule deleted' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Deletes a Reactor rule',
      tags: ['rules'],
    }),
    validator('param', v.object({ app_id: v.string(), rule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RuleResponseSchema) } },
          description: 'Reactor rule updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
        '504': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Gateway timeout',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Updates a Reactor rule',
      tags: ['rules'],
    }),
    validator('param', v.object({ app_id: v.string(), rule_id: v.string() })),
    validator('json', RulePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:id',
    describeRoute({
      description: 'Deletes the application with the specified application ID.',
      responses: {
        '204': { content: {}, description: 'App deleted' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Deletes an app',
      tags: ['apps'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:id',
    describeRoute({
      description: 'Updates the application with the specified application ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'App updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Updates an app',
      tags: ['apps'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', AppPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:id/pkcs12',
    describeRoute({
      description: "Updates the application's Apple Push Notification service (APNs) information.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'App updated',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'App not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: "Updates app's APNs info from a `.p12` file",
      tags: ['apps'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('form', AppPkcs12Schema),
    (c) => { throw new Error('Not implemented') },
  )
