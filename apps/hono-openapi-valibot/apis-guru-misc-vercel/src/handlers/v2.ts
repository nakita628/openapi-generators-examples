import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuthUserSchema,
  AuthUserLimitedSchema,
  PaginationSchema,
  TeamSchema,
  TeamLimitedSchema,
} from '../components'

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    describeRoute({
      description: 'Delete an Alias with the specified ID.',
      operationId: 'deleteAlias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({ status: v.literal('SUCCESS') })) },
          },
          description: 'The alias was successfully removed',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The alias was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete an Alias',
      tags: ['aliases'],
    }),
    validator(
      'param',
      v.object({
        aliasId: v.pipe(
          v.union([v.string()]),
          v.description('The ID or alias that will be removed'),
          v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:idOrUrl/events',
    describeRoute({
      description:
        'Get the build logs of a deployment by deployment ID and build ID. It can work as an infinite stream of logs or as a JSON endpoint depending on the input parameters.',
      operationId: 'getDeploymentEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.union([
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        serial: v.string(),
                        text: v.optional(v.string()),
                      }),
                      type: v.literal('command'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        serial: v.string(),
                      }),
                      type: v.literal('deployment-state'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        serial: v.string(),
                      }),
                      type: v.literal('delimiter'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        created: v.number(),
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        serial: v.string(),
                        text: v.optional(v.string()),
                      }),
                      type: v.literal('exit'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        requestId: v.optional(v.string()),
                        serial: v.string(),
                        text: v.optional(v.string()),
                      }),
                      type: v.literal('middleware'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        requestId: v.optional(v.string()),
                        serial: v.string(),
                        statusCode: v.optional(v.number()),
                        text: v.optional(v.string()),
                      }),
                      type: v.picklist([
                        'delimiter',
                        'command',
                        'stdout',
                        'stderr',
                        'exit',
                        'deployment-state',
                        'middleware',
                        'middleware-invocation',
                        'edge-function-invocation',
                        'fatal',
                      ]),
                    }),
                  ]),
                ),
              ),
            },
            'application/stream+json': {
              schema: resolver(
                v.union([
                  v.object({
                    created: v.number(),
                    payload: v.object({
                      date: v.number(),
                      deploymentId: v.string(),
                      id: v.string(),
                      serial: v.string(),
                      text: v.optional(v.string()),
                    }),
                    type: v.literal('command'),
                  }),
                  v.object({
                    created: v.number(),
                    payload: v.object({
                      date: v.number(),
                      deploymentId: v.string(),
                      id: v.string(),
                      info: v.object({
                        entrypoint: v.optional(v.string()),
                        name: v.string(),
                        path: v.optional(v.string()),
                        step: v.optional(v.string()),
                        type: v.string(),
                      }),
                      serial: v.string(),
                    }),
                    type: v.literal('deployment-state'),
                  }),
                  v.object({
                    created: v.number(),
                    payload: v.object({
                      date: v.number(),
                      deploymentId: v.string(),
                      id: v.string(),
                      info: v.object({
                        entrypoint: v.optional(v.string()),
                        name: v.string(),
                        path: v.optional(v.string()),
                        step: v.optional(v.string()),
                        type: v.string(),
                      }),
                      serial: v.string(),
                    }),
                    type: v.literal('delimiter'),
                  }),
                  v.object({
                    created: v.number(),
                    payload: v.object({
                      created: v.number(),
                      date: v.number(),
                      deploymentId: v.string(),
                      id: v.string(),
                      serial: v.string(),
                      text: v.optional(v.string()),
                    }),
                    type: v.literal('exit'),
                  }),
                  v.object({
                    created: v.number(),
                    payload: v.object({
                      date: v.number(),
                      deploymentId: v.string(),
                      id: v.string(),
                      info: v.object({
                        entrypoint: v.optional(v.string()),
                        name: v.string(),
                        path: v.optional(v.string()),
                        step: v.optional(v.string()),
                        type: v.string(),
                      }),
                      requestId: v.optional(v.string()),
                      serial: v.string(),
                      text: v.optional(v.string()),
                    }),
                    type: v.literal('middleware'),
                  }),
                  v.object({
                    created: v.number(),
                    payload: v.object({
                      date: v.number(),
                      deploymentId: v.string(),
                      id: v.string(),
                      info: v.object({
                        entrypoint: v.optional(v.string()),
                        name: v.string(),
                        path: v.optional(v.string()),
                        step: v.optional(v.string()),
                        type: v.string(),
                      }),
                      requestId: v.optional(v.string()),
                      serial: v.string(),
                      statusCode: v.optional(v.number()),
                      text: v.optional(v.string()),
                    }),
                    type: v.picklist([
                      'delimiter',
                      'command',
                      'stdout',
                      'stderr',
                      'exit',
                      'deployment-state',
                      'middleware',
                      'middleware-invocation',
                      'edge-function-invocation',
                      'fatal',
                    ]),
                  }),
                  v.union([
                    v.object({}),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        serial: v.string(),
                        text: v.optional(v.string()),
                      }),
                      type: v.literal('command'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        serial: v.string(),
                      }),
                      type: v.literal('deployment-state'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        serial: v.string(),
                      }),
                      type: v.literal('delimiter'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        created: v.number(),
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        serial: v.string(),
                        text: v.optional(v.string()),
                      }),
                      type: v.literal('exit'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        requestId: v.optional(v.string()),
                        serial: v.string(),
                        text: v.optional(v.string()),
                      }),
                      type: v.literal('middleware'),
                    }),
                    v.object({
                      created: v.number(),
                      payload: v.object({
                        date: v.number(),
                        deploymentId: v.string(),
                        id: v.string(),
                        info: v.object({
                          entrypoint: v.optional(v.string()),
                          name: v.string(),
                          path: v.optional(v.string()),
                          step: v.optional(v.string()),
                          type: v.string(),
                        }),
                        requestId: v.optional(v.string()),
                        serial: v.string(),
                        statusCode: v.optional(v.number()),
                        text: v.optional(v.string()),
                      }),
                      type: v.picklist([
                        'delimiter',
                        'command',
                        'stdout',
                        'stderr',
                        'exit',
                        'deployment-state',
                        'middleware',
                        'middleware-invocation',
                        'edge-function-invocation',
                        'fatal',
                      ]),
                    }),
                  ]),
                ]),
              ),
            },
          },
          description:
            'A stream of jsonlines where each line is a deployment log item.\nArray of deployment logs for the provided query.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get deployment events',
      tags: ['deployments'],
    }),
    validator(
      'param',
      v.object({
        idOrUrl: v.pipe(
          v.string(),
          v.description('The unique identifier or hostname of the deployment.'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        direction: v.pipe(
          v.optional(v.picklist(['backward', 'forward']), 'forward'),
          v.description('Order of the returned events based on the timestamp.'),
          v.metadata({ examples: ['backward'] }),
        ),
        follow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.description('When enabled, this endpoint will return live events as they happen.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Deployment build ID.'),
            v.metadata({ examples: ['bld_cotnkcr76'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp for when build logs should be pulled from.'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp for when the build logs should be pulled up until.'),
            v.metadata({ examples: [1540106318643] }),
          ),
        ),
        statusCode: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.string(),
            ]),
            v.description('HTTP status code range to filter events by.'),
            v.metadata({ examples: ['5xx'] }),
          ),
        ),
        delimiter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        builds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:id/aliases',
    describeRoute({
      description:
        'Retrieves all Aliases for the Deployment with the given ID. The authenticated User must own the deployment.',
      operationId: 'listDeploymentAliases',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  aliases: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          alias: v.pipe(
                            v.string(),
                            v.description(
                              'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                            ),
                            v.metadata({ examples: ['my-alias.vercel.app'] }),
                          ),
                          created: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date when the alias was created'),
                            v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
                          ),
                          protectionBypass: v.optional(
                            v.pipe(
                              v.record(v.string(), v.string()),
                              v.description(
                                'Construct a type with a set of properties K of type T',
                              ),
                            ),
                          ),
                          redirect: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Target destination domain for redirect when the alias is a redirect',
                              ),
                            ),
                          ),
                          uid: v.pipe(
                            v.string(),
                            v.description('The unique identifier of the alias'),
                            v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
                          ),
                        }),
                        v.description('A list of the aliases assigned to the deployment'),
                      ),
                    ),
                    v.description('A list of the aliases assigned to the deployment'),
                  ),
                }),
              ),
            },
          },
          description: 'The list of aliases assigned to the deployment',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List Deployment Aliases',
      tags: ['aliases'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    describeRoute({
      description:
        'Creates a new alias for the deployment with the given deployment ID. The authenticated user must own this deployment. If the desired alias is already assigned to another deployment, then it will be removed from the old deployment and assigned to the new one.',
      operationId: 'assignAlias',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  alias: v.pipe(
                    v.string(),
                    v.description('The assigned alias name'),
                    v.metadata({ examples: ['my-alias.vercel.app'] }),
                  ),
                  created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date when the alias was created'),
                    v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
                  ),
                  oldDeploymentId: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The unique identifier of the previously aliased deployment, only received when the alias was used before',
                      ),
                      v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
                    ),
                  ),
                  uid: v.pipe(
                    v.string(),
                    v.description('The unique identifier of the alias'),
                    v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
                  ),
                }),
              ),
            },
          },
          description: 'The alias was successfully assigned to the deployment',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe cert for the provided alias is not ready\nThe deployment is not READY and can not be aliased\nThe supplied alias is invalid',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'You do not have permission to access this resource.\nIf no .vercel.app alias exists then we fail (nothing to mirror)',
        },
        '404': {
          description:
            'The domain used for the alias was not found\nThe project for the given project can not be found\nThe deployment was not found',
        },
        '409': { description: 'The provided alias is already assigned to the given deployment' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Assign an Alias',
      tags: ['aliases'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.union([v.string()]),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          alias: v.pipe(
            v.string(),
            v.description('The alias we want to assign to the deployment defined in the URL'),
            v.metadata({ examples: ['my-alias.vercel.app'] }),
          ),
          redirect: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domains/:domain/records',
    describeRoute({
      description: 'Creates a DNS record for a domain.',
      operationId: 'createRecord',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ uid: v.string(), updated: v.number() }),
                  v.object({
                    uid: v.pipe(
                      v.string(),
                      v.description('The id of the newly created DNS record'),
                      v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
                    ),
                  }),
                ]),
              ),
            },
          },
          description: 'Successful response showing the uid of the newly created DNS record.',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: '' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create a DNS record',
      tags: ['dns'],
    }),
    validator(
      'param',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The domain used to create the DNS record.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.union([
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('A'), v.description('Must be of type `A`.')),
          value: v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('The record value must be a valid IPv4 address.'),
            v.metadata({ examples: ['192.0.2.42'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('AAAA'), v.description('Must be of type `AAAA`.')),
          value: v.pipe(
            v.pipe(v.string(), v.ipv6()),
            v.description('An AAAA record pointing to an IPv6 address.'),
            v.metadata({ examples: ['2001:DB8::42'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('ALIAS'), v.description('Must be of type `ALIAS`.')),
          value: v.pipe(
            v.string(),
            v.description(
              'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
            ),
            v.metadata({ examples: ['cname.vercel-dns.com'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('CAA'), v.description('Must be of type `CAA`.')),
          value: v.pipe(
            v.string(),
            v.description(
              'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
            ),
            v.metadata({ examples: ['0 issue \\"letsencrypt.org\\"'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('CNAME'), v.description('Must be of type `CNAME`.')),
          value: v.optional(
            v.pipe(
              v.string(),
              v.description('A CNAME record mapping to another domain name.'),
              v.metadata({ examples: ['cname.vercel-dns.com'] }),
            ),
          ),
        }),
        v.strictObject({
          mxPriority: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
            v.metadata({ examples: [10] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('MX'), v.description('Must be of type `MX`.')),
          value: v.pipe(
            v.string(),
            v.description(
              'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
            ),
            v.metadata({ examples: ['10 mail.example.com.'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
          ),
          srv: v.strictObject({
            port: v.union([
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
                v.metadata({ examples: [5000] }),
              ),
              v.null(),
            ]),
            priority: v.union([
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
                v.metadata({ examples: [10] }),
              ),
              v.null(),
            ]),
            target: v.optional(v.pipe(v.string(), v.metadata({ examples: ['host.example.com'] }))),
            weight: v.union([
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
                v.metadata({ examples: [10] }),
              ),
              v.null(),
            ]),
          }),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('SRV'), v.description('Must be of type `SRV`.')),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('TXT'), v.description('Must be of type `TXT`.')),
          value: v.pipe(
            v.string(),
            v.description('A TXT record containing arbitrary text.'),
            v.metadata({ examples: ['hello'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('NS'), v.description('Must be of type `NS`.')),
          value: v.optional(
            v.pipe(
              v.string(),
              v.description('An NS domain value.'),
              v.metadata({ examples: ['ns1.example.com'] }),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    describeRoute({
      description: 'Removes an existing DNS record from a domain name.',
      operationId: 'removeRecord',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Successful response by removing the specified DNS record.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a DNS record',
      tags: ['dns'],
    }),
    validator(
      'param',
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        recordId: v.pipe(v.string(), v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] })),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    describeRoute({
      description:
        "Before you create a deployment you need to upload the required files for that deployment. To do it, you need to first upload each file to this endpoint. Once that's completed, you can create a new deployment with the uploaded files. The file content must be placed inside the body of the request. In the case of a successful response you'll receive a status code 200 with an empty body.",
      operationId: 'uploadFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    urls: v.pipe(
                      v.array(v.string()),
                      v.description('Array of URLs where the file was updated'),
                      v.metadata({ examples: [['example-upload.aws.com']] }),
                    ),
                  }),
                  v.object({}),
                ]),
              ),
            },
          },
          description: 'File already uploaded\nFile successfully uploaded',
        },
        '400': {
          description:
            'One of the provided values in the headers is invalid\nDigest is not valid\nFile size is not valid',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Upload Deployment Files',
      tags: ['deployments'],
    }),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'content-length': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The file size in bytes'),
          ),
          'x-vercel-digest': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('The file SHA1 used to check the integrity'),
          ),
          'x-now-digest': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('The file SHA1 used to check the integrity'),
            v.metadata({ deprecated: true }),
          ),
          'x-now-size': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The file size as an alternative to `Content-Length`'),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/log-drains',
    describeRoute({
      description:
        'Retrieves a list of all Integration log drains that are defined for the authorized account. When using an OAuth2 token, the list is limited to log drains created by the authenticated integration.',
      operationId: 'getIntegrationLogDrains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    branch: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The branch regexp of log drain'),
                        v.metadata({ examples: ['feature/*'] }),
                      ),
                    ),
                    clientId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The oauth2 client application id that created this log drain',
                        ),
                        v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
                      ),
                    ),
                    configurationId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The client configuration this log drain was created with'),
                        v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
                      ),
                    ),
                    createdAt: v.pipe(
                      v.number(),
                      v.description('A timestamp that tells you when the log drain was created'),
                      v.metadata({ examples: [1558531915505] }),
                    ),
                    createdFrom: v.optional(
                      v.pipe(
                        v.picklist(['self-served', 'integration']),
                        v.description(
                          'Whether the log drain was created by an integration or by a user',
                        ),
                        v.metadata({ examples: ['integration'] }),
                      ),
                    ),
                    deliveryFormat: v.optional(
                      v.pipe(
                        v.picklist(['json', 'ndjson', 'syslog']),
                        v.description('The delivery log format'),
                        v.metadata({ examples: ['json'] }),
                      ),
                    ),
                    environment: v.optional(
                      v.pipe(
                        v.picklist(['production', 'preview']),
                        v.description('The environment of log drain'),
                        v.metadata({ examples: ['production'] }),
                      ),
                    ),
                    headers: v.optional(
                      v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Construct a type with a set of properties K of type T'),
                        v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The unique identifier of the log drain. Always prefixed with `ld_`',
                      ),
                      v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the log drain'),
                      v.metadata({ examples: ['My first log drain'] }),
                    ),
                    ownerId: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the team or user whose events will trigger the log drain',
                      ),
                      v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                    ),
                    projectId: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.metadata({
                          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                        }),
                      ),
                    ),
                    projectIds: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description(
                          'The identifier of the projects this log drain is associated with',
                        ),
                        v.metadata({
                          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                        }),
                      ),
                    ),
                    sources: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                            v.description(
                              'The sources from which logs are currently being delivered to this log drain.',
                            ),
                            v.metadata({ examples: [['build', 'edge']] }),
                          ),
                        ),
                        v.description(
                          'The sources from which logs are currently being delivered to this log drain.',
                        ),
                        v.metadata({ examples: [['build', 'edge']] }),
                      ),
                    ),
                    type: v.pipe(
                      v.picklist(['json', 'ndjson', 'syslog']),
                      v.description('The type of log format'),
                      v.metadata({ examples: ['json'] }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('The URL to call when logs are generated'),
                      v.metadata({ examples: ['https://example.com/log-drain'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A list of log drains',
        },
        '400': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieves a list of Integration log drains',
      tags: ['logDrains'],
    }),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/log-drains',
    describeRoute({
      description:
        'Creates an Integration log drain. This endpoint must be called with an OAuth2 client (integration), since log drains are tied to integrations. If it is called with a different token type it will produce a 400 error.',
      operationId: 'createLogDrain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  branch: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The branch regexp of log drain'),
                      v.metadata({ examples: ['feature/*'] }),
                    ),
                  ),
                  clientId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The oauth2 client application id that created this log drain'),
                      v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
                    ),
                  ),
                  configurationId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The client configuration this log drain was created with'),
                      v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
                    ),
                  ),
                  createdAt: v.pipe(
                    v.number(),
                    v.description('A timestamp that tells you when the log drain was created'),
                    v.metadata({ examples: [1558531915505] }),
                  ),
                  createdFrom: v.optional(
                    v.pipe(
                      v.picklist(['self-served', 'integration']),
                      v.description(
                        'Whether the log drain was created by an integration or by a user',
                      ),
                      v.metadata({ examples: ['integration'] }),
                    ),
                  ),
                  deliveryFormat: v.optional(
                    v.pipe(
                      v.picklist(['json', 'ndjson', 'syslog']),
                      v.description('The delivery log format'),
                      v.metadata({ examples: ['json'] }),
                    ),
                  ),
                  environment: v.optional(
                    v.pipe(
                      v.picklist(['preview', 'production']),
                      v.description('The environment of log drain'),
                      v.metadata({ examples: ['production'] }),
                    ),
                  ),
                  headers: v.optional(
                    v.pipe(
                      v.record(v.string(), v.string()),
                      v.description('Construct a type with a set of properties K of type T'),
                      v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The unique identifier of the log drain. Always prefixed with `ld_`',
                    ),
                    v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the log drain'),
                    v.metadata({ examples: ['My first log drain'] }),
                  ),
                  ownerId: v.pipe(
                    v.string(),
                    v.description(
                      'The identifier of the team or user whose events will trigger the log drain',
                    ),
                    v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
                  ),
                  projectId: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
                    ),
                  ),
                  projectIds: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'The identifier of the projects this log drain is associated with',
                      ),
                      v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
                    ),
                  ),
                  sources: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
                          v.description(
                            'The sources from which logs are currently being delivered to this log drain.',
                          ),
                          v.metadata({ examples: [['build', 'edge']] }),
                        ),
                      ),
                      v.description(
                        'The sources from which logs are currently being delivered to this log drain.',
                      ),
                      v.metadata({ examples: [['build', 'edge']] }),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['json', 'ndjson', 'syslog']),
                    v.description('The type of log format'),
                    v.metadata({ examples: ['json'] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL to call when logs are generated'),
                    v.metadata({ examples: ['https://example.com/log-drain'] }),
                  ),
                }),
              ),
            },
          },
          description: 'The log drain was successfully created',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nThe provided token is not from an OAuth2 Client',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Creates a new Integration Log Drain',
      tags: ['logDrains'],
    }),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.object({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.optional(
          v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The delivery log format'),
            v.metadata({ examples: ['json'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
          v.description('The name of the log drain'),
          v.metadata({ examples: ['My first log drain'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
            v.description(
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            ),
            v.metadata({ examples: ['a1Xsfd325fXcs'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(https?|syslog\\+tls|syslog):\/\//)),
          v.description(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
          v.metadata({ examples: ['https://example.com/log-drain'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/secrets/:idOrName',
    describeRoute({
      description: "This deletes the user's secret defined in the URL.",
      operationId: 'deleteSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  created: v.pipe(
                    v.number(),
                    v.description('The date when the secret was created.'),
                    v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the deleted secret.'),
                    v.metadata({ examples: ['my-api-key'] }),
                  ),
                  uid: v.pipe(
                    v.string(),
                    v.description('The unique identifier of the deleted secret.'),
                    v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a secret',
      tags: ['secrets'],
    }),
    validator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The name or the unique identifier to which the secret belongs to.'),
          v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/secrets/:name',
    describeRoute({
      description: 'Allows to create a new secret.',
      operationId: 'createSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date when the secret was created.'),
                    v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
                  ),
                  createdAt: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('Timestamp for when the secret was created.'),
                      v.metadata({ examples: [1609492210000] }),
                    ),
                  ),
                  decryptable: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether the secret value can be decrypted after it has been created.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the secret.'),
                    v.metadata({ examples: ['my-api-key'] }),
                  ),
                  projectId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The unique identifier of the project which the secret belongs to.',
                      ),
                      v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
                    ),
                  ),
                  teamId: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The unique identifier of the team the secret was created for.',
                      ),
                      v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                    ),
                  ),
                  uid: v.pipe(
                    v.string(),
                    v.description('The unique identifier of the secret.'),
                    v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
                  ),
                  userId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The unique identifier of the user who created the secret.'),
                      v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
                    ),
                  ),
                  value: v.partial(
                    v.object({ data: v.array(v.number()), type: v.literal('Buffer') }),
                  ),
                }),
              ),
            },
          },
          description: 'Successful response showing the created secret.',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create a new secret',
      tags: ['secrets'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        decryptable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the secret value can be decrypted after it has been created.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the secret (max 100 characters).'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Associate a secret to a project.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the new secret.'),
          v.metadata({ examples: ['some secret value'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/secrets/:name',
    describeRoute({
      description:
        "Enables to edit the name of a user's secret. The name has to be unique to that user's secrets.",
      operationId: 'renameSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Enables basic storage and retrieval of dates and times.'),
                  ),
                  name: v.string(),
                  oldName: v.string(),
                  uid: v.string(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Change secret name',
      tags: ['secrets'],
    }),
    validator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('The name of the new secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams',
    describeRoute({
      description: 'Get a paginated list of all the Teams the authenticated User is a member of.',
      operationId: 'getTeams',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    pagination: PaginationSchema,
                    teams: v.array(v.union([TeamSchema, TeamLimitedSchema])),
                  }),
                  v.description('A paginated list of teams.'),
                ),
              ),
            },
          },
          description: 'A paginated list of teams.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List all teams',
      tags: ['teams'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of Teams which may be returned.'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp (in milliseconds) to only include Teams created since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp (in milliseconds) to only include Teams created until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    describeRoute({
      description: 'Get information for the Team specified by the `teamId` parameter.',
      operationId: 'getTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamSchema) } },
          description: 'The requested team',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': {
          description:
            'You do not have permission to access this resource.\nNot authorized to access the team.',
        },
        '404': { description: 'Team was not found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a Team',
      tags: ['teams'],
    }),
    validator('param', v.object({ teamId: v.string() })),
    validator('query', v.partial(v.object({ slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    describeRoute({
      description:
        'Update the information of a Team specified by the `teamId` parameter. The request body should contain the information that will be updated on the Team.',
      operationId: 'patchTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamSchema) } },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': { description: '' },
        '403': {
          description:
            'You do not have permission to access this resource.\nNot authorized to update the team. Must be an OWNER.',
        },
        '404': { description: 'Team was not found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update a Team',
      tags: ['teams'],
    }),
    validator('param', v.object({ teamId: v.string() })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          avatar: v.pipe(v.string(), v.description('The hash value of an uploaded image.')),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(140)),
            v.description('A short text that describes the team.'),
            v.metadata({
              examples: ['Our mission is to make cloud computing accessible to everyone'],
            }),
          ),
          emailDomain: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['example.com'] })),
          enablePreviewFeedback: v.pipe(
            v.string(),
            v.description('Enable preview comments: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
          migrateExistingEnvVariablesToSensitive: v.pipe(
            v.boolean(),
            v.description(
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the team.'),
            v.metadata({ examples: ['My Team'] }),
          ),
          previewDeploymentSuffix: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description('Suffix that will be used for all preview deployments.'),
            v.metadata({ examples: ['example.dev'] }),
          ),
          regenerateInviteCode: v.pipe(
            v.boolean(),
            v.description('Create a new invite code and replace the current one.'),
            v.metadata({ examples: [true] }),
          ),
          remoteCaching: v.pipe(
            v.partial(
              v.strictObject({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable remote caching for the team.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Whether or not remote caching is enabled for the team'),
          ),
          saml: v.partial(
            v.strictObject({
              enforced: v.pipe(
                v.boolean(),
                v.description('Require that members of the team use SAML Single Sign-On.'),
                v.metadata({ examples: [true] }),
              ),
              roles: v.record(
                v.string(),
                v.picklist(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              ),
            }),
          ),
          sensitiveEnvironmentVariablePolicy: v.pipe(
            v.string(),
            v.description('Sensitive environment variable policy: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
          slug: v.pipe(
            v.string(),
            v.description('A new slug for the team.'),
            v.metadata({ examples: ['my-team'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/members',
    describeRoute({
      description: 'Get a paginated list of team members for the provided team.',
      operationId: 'getTeamMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    emailInviteCodes: v.optional(
                      v.array(
                        v.object({
                          createdAt: v.optional(v.number()),
                          email: v.optional(v.string()),
                          id: v.string(),
                          isDSyncUser: v.boolean(),
                          role: v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
                        }),
                      ),
                    ),
                    members: v.array(
                      v.object({
                        accessRequestedAt: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'Timestamp in milliseconds for when this team member was accepted by an owner.',
                            ),
                            v.metadata({ examples: [1588820733602] }),
                          ),
                        ),
                        avatar: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('ID of the file for the Avatar of this member.'),
                            v.metadata({ examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'] }),
                          ),
                        ),
                        bitbucket: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                accountId: v.string(),
                                email: v.string(),
                                login: v.string(),
                                userId: v.number(),
                              }),
                            ),
                            v.description('Information about the Bitbucket account of this user.'),
                          ),
                        ),
                        confirmed: v.pipe(
                          v.boolean(),
                          v.description(
                            'Boolean that indicates if this member was confirmed by an owner.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                        createdAt: v.pipe(
                          v.number(),
                          v.description('Timestamp in milliseconds when this member was added.'),
                          v.metadata({ examples: [1588720733602] }),
                        ),
                        email: v.pipe(
                          v.string(),
                          v.description('The email of this member.'),
                          v.metadata({ examples: ['jane.doe@example.com'] }),
                        ),
                        github: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                accountId: v.string(),
                                email: v.string(),
                                login: v.string(),
                                userId: v.number(),
                              }),
                            ),
                            v.description('Information about the GitHub account for this user.'),
                          ),
                        ),
                        gitlab: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                accountId: v.string(),
                                email: v.string(),
                                login: v.string(),
                                userId: v.number(),
                              }),
                            ),
                            v.description('Information about the GitLab account of this user.'),
                          ),
                        ),
                        joinedFrom: v.optional(
                          v.pipe(
                            v.object({
                              commitId: v.optional(v.string()),
                              dsyncConnectedAt: v.optional(v.number()),
                              dsyncUserId: v.optional(v.string()),
                              gitUserId: v.optional(v.union([v.string(), v.number()])),
                              gitUserLogin: v.optional(v.string()),
                              idpUserId: v.optional(v.string()),
                              origin: v.picklist([
                                'import',
                                'gitlab',
                                'bitbucket',
                                'github',
                                'mail',
                                'link',
                                'teams',
                                'saml',
                                'dsync',
                                'feedback',
                              ]),
                              repoId: v.optional(v.string()),
                              repoPath: v.optional(v.string()),
                              ssoConnectedAt: v.optional(v.number()),
                              ssoUserId: v.optional(v.string()),
                            }),
                            v.description(
                              'Map with information about the members origin if they joined by requesting access.',
                            ),
                          ),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('The name of this user.'),
                            v.metadata({ examples: ['Jane Doe'] }),
                          ),
                        ),
                        role: v.pipe(
                          v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
                          v.description('Role of this user in the team.'),
                          v.metadata({ examples: ['OWNER'] }),
                        ),
                        uid: v.pipe(
                          v.string(),
                          v.description('The ID of this user.'),
                          v.metadata({ examples: ['zTuNVUXEAvvnNN3IaqinkyMw'] }),
                        ),
                        username: v.pipe(
                          v.string(),
                          v.description('The unique username of this user.'),
                          v.metadata({ examples: ['jane-doe'] }),
                        ),
                      }),
                    ),
                    pagination: v.object({
                      count: v.pipe(
                        v.number(),
                        v.description('Amount of items in the current page.'),
                        v.metadata({ examples: [20] }),
                      ),
                      hasNext: v.boolean(),
                      next: v.pipe(
                        v.nullable(v.number()),
                        v.description('Timestamp that must be used to request the next page.'),
                        v.metadata({ examples: [1540095775951] }),
                      ),
                      prev: v.pipe(
                        v.nullable(v.number()),
                        v.description('Timestamp that must be used to request the previous page.'),
                        v.metadata({ examples: [1540095775951] }),
                      ),
                    }),
                  }),
                  v.description('Paginated list of members for the team.'),
                ),
              ),
            },
          },
          description: 'Paginated list of members for the team.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'No team was found.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List team members',
      tags: ['teams'],
    }),
    validator('param', v.object({ teamId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit how many teams should be returned'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp in milliseconds to only include members added since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp in milliseconds to only include members added until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          search: v.pipe(
            v.string(),
            v.description('Search team members by their name, username, and email.'),
          ),
          role: v.pipe(
            v.picklist(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER']),
            v.description('Only return members with the specified team role.'),
            v.metadata({ examples: ['OWNER'] }),
          ),
          excludeProject: v.pipe(
            v.string(),
            v.description('Exclude members who belong to the specified project.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user',
    describeRoute({
      description: 'Retrieves information related to the currently authenticated User.',
      operationId: 'getAuthUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({ user: v.union([AuthUserSchema, AuthUserLimitedSchema]) }),
                  v.description('Successful response.'),
                ),
              ),
            },
          },
          description: 'Successful response.',
        },
        '400': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get the User',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
