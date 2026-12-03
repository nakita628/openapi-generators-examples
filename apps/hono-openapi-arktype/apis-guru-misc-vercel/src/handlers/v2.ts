import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({ status: "'SUCCESS'" })) } },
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
      type({ aliasId: type('string').describe('The ID or alias that will be removed') }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              created: 'number',
                              payload: type({
                                date: 'number',
                                deploymentId: 'string',
                                id: 'string',
                                serial: 'string',
                                'text?': 'string',
                              }),
                              type: "'command'",
                            }),
                          ).or(
                            type({
                              created: 'number',
                              payload: type({
                                date: 'number',
                                deploymentId: 'string',
                                id: 'string',
                                info: type({
                                  'entrypoint?': 'string',
                                  name: 'string',
                                  'path?': 'string',
                                  'step?': 'string',
                                  type: 'string',
                                }),
                                serial: 'string',
                              }),
                              type: "'deployment-state'",
                            }),
                          ),
                        ).or(
                          type({
                            created: 'number',
                            payload: type({
                              date: 'number',
                              deploymentId: 'string',
                              id: 'string',
                              info: type({
                                'entrypoint?': 'string',
                                name: 'string',
                                'path?': 'string',
                                'step?': 'string',
                                type: 'string',
                              }),
                              serial: 'string',
                            }),
                            type: "'delimiter'",
                          }),
                        ),
                      ).or(
                        type({
                          created: 'number',
                          payload: type({
                            created: 'number',
                            date: 'number',
                            deploymentId: 'string',
                            id: 'string',
                            serial: 'string',
                            'text?': 'string',
                          }),
                          type: "'exit'",
                        }),
                      ),
                    ).or(
                      type({
                        created: 'number',
                        payload: type({
                          date: 'number',
                          deploymentId: 'string',
                          id: 'string',
                          info: type({
                            'entrypoint?': 'string',
                            name: 'string',
                            'path?': 'string',
                            'step?': 'string',
                            type: 'string',
                          }),
                          'requestId?': 'string',
                          serial: 'string',
                          'text?': 'string',
                        }),
                        type: "'middleware'",
                      }),
                    ),
                  ).or(
                    type({
                      created: 'number',
                      payload: type({
                        date: 'number',
                        deploymentId: 'string',
                        id: 'string',
                        info: type({
                          'entrypoint?': 'string',
                          name: 'string',
                          'path?': 'string',
                          'step?': 'string',
                          type: 'string',
                        }),
                        'requestId?': 'string',
                        serial: 'string',
                        'statusCode?': 'number',
                        'text?': 'string',
                      }),
                      type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
                    }),
                  ),
                ).array(),
              ),
            },
            'application/stream+json': {
              schema: resolver(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              created: 'number',
                              payload: type({
                                date: 'number',
                                deploymentId: 'string',
                                id: 'string',
                                serial: 'string',
                                'text?': 'string',
                              }),
                              type: "'command'",
                            }),
                          ).or(
                            type({
                              created: 'number',
                              payload: type({
                                date: 'number',
                                deploymentId: 'string',
                                id: 'string',
                                info: type({
                                  'entrypoint?': 'string',
                                  name: 'string',
                                  'path?': 'string',
                                  'step?': 'string',
                                  type: 'string',
                                }),
                                serial: 'string',
                              }),
                              type: "'deployment-state'",
                            }),
                          ),
                        ).or(
                          type({
                            created: 'number',
                            payload: type({
                              date: 'number',
                              deploymentId: 'string',
                              id: 'string',
                              info: type({
                                'entrypoint?': 'string',
                                name: 'string',
                                'path?': 'string',
                                'step?': 'string',
                                type: 'string',
                              }),
                              serial: 'string',
                            }),
                            type: "'delimiter'",
                          }),
                        ),
                      ).or(
                        type({
                          created: 'number',
                          payload: type({
                            created: 'number',
                            date: 'number',
                            deploymentId: 'string',
                            id: 'string',
                            serial: 'string',
                            'text?': 'string',
                          }),
                          type: "'exit'",
                        }),
                      ),
                    ).or(
                      type({
                        created: 'number',
                        payload: type({
                          date: 'number',
                          deploymentId: 'string',
                          id: 'string',
                          info: type({
                            'entrypoint?': 'string',
                            name: 'string',
                            'path?': 'string',
                            'step?': 'string',
                            type: 'string',
                          }),
                          'requestId?': 'string',
                          serial: 'string',
                          'text?': 'string',
                        }),
                        type: "'middleware'",
                      }),
                    ),
                  ).or(
                    type({
                      created: 'number',
                      payload: type({
                        date: 'number',
                        deploymentId: 'string',
                        id: 'string',
                        info: type({
                          'entrypoint?': 'string',
                          name: 'string',
                          'path?': 'string',
                          'step?': 'string',
                          type: 'string',
                        }),
                        'requestId?': 'string',
                        serial: 'string',
                        'statusCode?': 'number',
                        'text?': 'string',
                      }),
                      type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
                    }),
                  ),
                ).or(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(type({})).or(
                              type({
                                created: 'number',
                                payload: type({
                                  date: 'number',
                                  deploymentId: 'string',
                                  id: 'string',
                                  serial: 'string',
                                  'text?': 'string',
                                }),
                                type: "'command'",
                              }),
                            ),
                          ).or(
                            type({
                              created: 'number',
                              payload: type({
                                date: 'number',
                                deploymentId: 'string',
                                id: 'string',
                                info: type({
                                  'entrypoint?': 'string',
                                  name: 'string',
                                  'path?': 'string',
                                  'step?': 'string',
                                  type: 'string',
                                }),
                                serial: 'string',
                              }),
                              type: "'deployment-state'",
                            }),
                          ),
                        ).or(
                          type({
                            created: 'number',
                            payload: type({
                              date: 'number',
                              deploymentId: 'string',
                              id: 'string',
                              info: type({
                                'entrypoint?': 'string',
                                name: 'string',
                                'path?': 'string',
                                'step?': 'string',
                                type: 'string',
                              }),
                              serial: 'string',
                            }),
                            type: "'delimiter'",
                          }),
                        ),
                      ).or(
                        type({
                          created: 'number',
                          payload: type({
                            created: 'number',
                            date: 'number',
                            deploymentId: 'string',
                            id: 'string',
                            serial: 'string',
                            'text?': 'string',
                          }),
                          type: "'exit'",
                        }),
                      ),
                    ).or(
                      type({
                        created: 'number',
                        payload: type({
                          date: 'number',
                          deploymentId: 'string',
                          id: 'string',
                          info: type({
                            'entrypoint?': 'string',
                            name: 'string',
                            'path?': 'string',
                            'step?': 'string',
                            type: 'string',
                          }),
                          'requestId?': 'string',
                          serial: 'string',
                          'text?': 'string',
                        }),
                        type: "'middleware'",
                      }),
                    ),
                  ).or(
                    type({
                      created: 'number',
                      payload: type({
                        date: 'number',
                        deploymentId: 'string',
                        id: 'string',
                        info: type({
                          'entrypoint?': 'string',
                          name: 'string',
                          'path?': 'string',
                          'step?': 'string',
                          type: 'string',
                        }),
                        'requestId?': 'string',
                        serial: 'string',
                        'statusCode?': 'number',
                        'text?': 'string',
                      }),
                      type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
                    }),
                  ),
                ),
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
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
      }),
    ),
    validator(
      'query',
      type({
        'direction?': type("'backward' | 'forward'").describe(
          'Order of the returned events based on the timestamp.',
        ),
        'follow?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1')
          .describe('When enabled, this endpoint will return live events as they happen.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Maximum number of events to return. Provide `-1` to return all available logs.',
          ),
        'name?': type('string').describe('Deployment build ID.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp for when build logs should be pulled from.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp for when the build logs should be pulled up until.'),
        'statusCode?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('HTTP status code range to filter events by.'),
        'delimiter?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'builds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'teamId?': 'string',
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
                type({
                  aliases: type(
                    type({
                      alias: type('string').describe(
                        'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                      ),
                      created: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date when the alias was created'),
                      'protectionBypass?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                      'redirect?': type('string | null').describe(
                        'Target destination domain for redirect when the alias is a redirect',
                      ),
                      uid: type('string').describe('The unique identifier of the alias'),
                    }).describe('A list of the aliases assigned to the deployment'),
                  )
                    .array()
                    .describe('A list of the aliases assigned to the deployment'),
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
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  alias: type('string').describe('The assigned alias name'),
                  created: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date when the alias was created'),
                  'oldDeploymentId?': type('string | null').describe(
                    'The unique identifier of the previously aliased deployment, only received when the alias was used before',
                  ),
                  uid: type('string').describe('The unique identifier of the alias'),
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
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'alias?': type('string').describe(
          'The alias we want to assign to the deployment defined in the URL',
        ),
        'redirect?': type('string | null').describe(
          'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        ),
      }),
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
                type(type({ uid: 'string', updated: 'number' })).or(
                  type({ uid: type('string').describe('The id of the newly created DNS record') }),
                ),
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
      type({ domain: type('string').describe('The domain used to create the DNS record.') }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        name: type('string').describe(
                          'A subdomain name or an empty string for the root domain.',
                        ),
                        'ttl?': type('number >= 60 & number <= 2147483647').describe(
                          'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                        ),
                        type: type("'A'").describe('Must be of type `A`.'),
                        value: type('string.ip.v4').describe(
                          'The record value must be a valid IPv4 address.',
                        ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        name: type('string').describe(
                          'A subdomain name or an empty string for the root domain.',
                        ),
                        'ttl?': type('number >= 60 & number <= 2147483647').describe(
                          'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                        ),
                        type: type("'AAAA'").describe('Must be of type `AAAA`.'),
                        value: type('string.ip.v6').describe(
                          'An AAAA record pointing to an IPv6 address.',
                        ),
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      name: type('string').describe(
                        'A subdomain name or an empty string for the root domain.',
                      ),
                      'ttl?': type('number >= 60 & number <= 2147483647').describe(
                        'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                      ),
                      type: type("'ALIAS'").describe('Must be of type `ALIAS`.'),
                      value: type('string').describe(
                        'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
                      ),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    name: type('string').describe(
                      'A subdomain name or an empty string for the root domain.',
                    ),
                    'ttl?': type('number >= 60 & number <= 2147483647').describe(
                      'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                    ),
                    type: type("'CAA'").describe('Must be of type `CAA`.'),
                    value: type('string').describe(
                      'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
                    ),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  name: type('string').describe(
                    'A subdomain name or an empty string for the root domain.',
                  ),
                  'ttl?': type('number >= 60 & number <= 2147483647').describe(
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  ),
                  type: type("'CNAME'").describe('Must be of type `CNAME`.'),
                  'value?': type('string').describe(
                    'A CNAME record mapping to another domain name.',
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                mxPriority: 'number >= 0 & number <= 65535',
                name: type('string').describe(
                  'A subdomain name or an empty string for the root domain.',
                ),
                'ttl?': type('number >= 60 & number <= 2147483647').describe(
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                ),
                type: type("'MX'").describe('Must be of type `MX`.'),
                value: type('string').describe(
                  'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              name: type('string').describe(
                'A subdomain name or an empty string for the root domain.',
              ),
              srv: type({
                port: 'number >= 0 & number <= 65535 | null',
                priority: 'number >= 0 & number <= 65535 | null',
                'target?': 'string',
                weight: 'number >= 0 & number <= 65535 | null',
                '+': 'reject',
              }),
              'ttl?': type('number >= 60 & number <= 2147483647').describe(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              type: type("'SRV'").describe('Must be of type `SRV`.'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            name: type('string').describe(
              'A subdomain name or an empty string for the root domain.',
            ),
            'ttl?': type('number >= 60 & number <= 2147483647').describe(
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
            ),
            type: type("'TXT'").describe('Must be of type `TXT`.'),
            value: type('string').describe('A TXT record containing arbitrary text.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          name: type('string').describe('A subdomain name.'),
          'ttl?': type('number >= 60 & number <= 2147483647').describe(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          type: type("'NS'").describe('Must be of type `NS`.'),
          'value?': type('string').describe('An NS domain value.'),
          '+': 'reject',
        }),
      ),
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
          content: { 'application/json': { schema: resolver(type({})) } },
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
    validator('param', type({ domain: 'string', recordId: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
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
                type(
                  type({
                    urls: type('string[]').describe('Array of URLs where the file was updated'),
                  }),
                ).or(type({})),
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'header',
      type({
        'content-length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The file size in bytes'),
        'x-vercel-digest?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The file SHA1 used to check the integrity'),
        'x-now-digest?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The file SHA1 used to check the integrity'),
        'x-now-size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The file size as an alternative to `Content-Length`'),
      }),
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
                type(
                  type({
                    'branch?': type('string').describe('The branch regexp of log drain'),
                    'clientId?': type('string').describe(
                      'The oauth2 client application id that created this log drain',
                    ),
                    'configurationId?': type('string').describe(
                      'The client configuration this log drain was created with',
                    ),
                    createdAt: type('number').describe(
                      'A timestamp that tells you when the log drain was created',
                    ),
                    'createdFrom?': type("'self-served' | 'integration'").describe(
                      'Whether the log drain was created by an integration or by a user',
                    ),
                    'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe(
                      'The delivery log format',
                    ),
                    'environment?': type("'production' | 'preview'").describe(
                      'The environment of log drain',
                    ),
                    'headers?': type({ '[string]': 'string' }).describe(
                      'Construct a type with a set of properties K of type T',
                    ),
                    id: type('string').describe(
                      'The unique identifier of the log drain. Always prefixed with `ld_`',
                    ),
                    name: type('string').describe('The name of the log drain'),
                    ownerId: type('string').describe(
                      'The identifier of the team or user whose events will trigger the log drain',
                    ),
                    'projectId?': 'string | null',
                    'projectIds?': type('string[]').describe(
                      'The identifier of the projects this log drain is associated with',
                    ),
                    'sources?': type(
                      type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
                        'The sources from which logs are currently being delivered to this log drain.',
                      ),
                    )
                      .array()
                      .describe(
                        'The sources from which logs are currently being delivered to this log drain.',
                      ),
                    type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
                    url: type('string').describe('The URL to call when logs are generated'),
                  }),
                ).array(),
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
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  'branch?': type('string').describe('The branch regexp of log drain'),
                  'clientId?': type('string').describe(
                    'The oauth2 client application id that created this log drain',
                  ),
                  'configurationId?': type('string').describe(
                    'The client configuration this log drain was created with',
                  ),
                  createdAt: type('number').describe(
                    'A timestamp that tells you when the log drain was created',
                  ),
                  'createdFrom?': type("'self-served' | 'integration'").describe(
                    'Whether the log drain was created by an integration or by a user',
                  ),
                  'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe(
                    'The delivery log format',
                  ),
                  'environment?': type("'preview' | 'production'").describe(
                    'The environment of log drain',
                  ),
                  'headers?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                  id: type('string').describe(
                    'The unique identifier of the log drain. Always prefixed with `ld_`',
                  ),
                  name: type('string').describe('The name of the log drain'),
                  ownerId: type('string').describe(
                    'The identifier of the team or user whose events will trigger the log drain',
                  ),
                  'projectId?': 'string | null',
                  'projectIds?': type('string[]').describe(
                    'The identifier of the projects this log drain is associated with',
                  ),
                  'sources?': type(
                    type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
                      'The sources from which logs are currently being delivered to this log drain.',
                    ),
                  )
                    .array()
                    .describe(
                      'The sources from which logs are currently being delivered to this log drain.',
                    ),
                  type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
                  url: type('string').describe('The URL to call when logs are generated'),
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Headers to be sent together with the request',
        ),
        name: type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the log drain'),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        'secret?': type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'A secret to sign log drain notification headers so a consumer can verify their authenticity',
          ),
        'sources?': type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        url: type('string.url')
          .and(/^(https?|syslog\\+tls|syslog):\/\//)
          .describe(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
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
                type({
                  created: type('number').describe('The date when the secret was created.'),
                  name: type('string').describe('The name of the deleted secret.'),
                  uid: type('string').describe('The unique identifier of the deleted secret.'),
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
      type({
        idOrName: type('string').describe(
          'The name or the unique identifier to which the secret belongs to.',
        ),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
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
                type({
                  created: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date when the secret was created.'),
                  'createdAt?': type('number').describe(
                    'Timestamp for when the secret was created.',
                  ),
                  'decryptable?': type('boolean').describe(
                    'Indicates whether the secret value can be decrypted after it has been created.',
                  ),
                  name: type('string').describe('The name of the secret.'),
                  'projectId?': type('string').describe(
                    'The unique identifier of the project which the secret belongs to.',
                  ),
                  'teamId?': type('string | null').describe(
                    'The unique identifier of the team the secret was created for.',
                  ),
                  uid: type('string').describe('The unique identifier of the secret.'),
                  'userId?': type('string').describe(
                    'The unique identifier of the user who created the secret.',
                  ),
                  value: type({ 'data?': 'number[]', 'type?': "'Buffer'" }),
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
    validator('param', type({ name: 'string' })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'decryptable?': type('boolean').describe(
          'Whether the secret value can be decrypted after it has been created.',
        ),
        name: type('string').describe('The name of the secret (max 100 characters).'),
        'projectId?': type('string').describe('Associate a secret to a project.'),
        value: type('string').describe('The value of the new secret.'),
        '+': 'reject',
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
                type({
                  created: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Enables basic storage and retrieval of dates and times.'),
                  name: 'string',
                  oldName: 'string',
                  uid: 'string',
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
    validator('param', type({ name: type('string').describe('The name of the secret.') })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({ name: type('string').describe('The name of the new secret.'), '+': 'reject' }),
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
                type({
                  pagination: PaginationSchema,
                  teams: type(type(TeamSchema).or(TeamLimitedSchema)).array(),
                }).describe('A paginated list of teams.'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of Teams which may be returned.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp (in milliseconds) to only include Teams created since then.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp (in milliseconds) to only include Teams created until then.'),
      }),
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
    validator('param', type({ teamId: 'string' })),
    validator('query', type({ 'slug?': 'string' })),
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
    validator('param', type({ teamId: 'string' })),
    validator(
      'json',
      type({
        'avatar?': type('string').describe('The hash value of an uploaded image.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('A short text that describes the team.'),
        'emailDomain?': 'string | null',
        'enablePreviewFeedback?': type('string').describe(
          'Enable preview comments: one of on, off or default.',
        ),
        'migrateExistingEnvVariablesToSensitive?': type('boolean').describe(
          'Runs a task that migrates all existing environment variables to sensitive environment variables.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the team.'),
        'previewDeploymentSuffix?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .or('null')
          .describe('Suffix that will be used for all preview deployments.'),
        'regenerateInviteCode?': type('boolean').describe(
          'Create a new invite code and replace the current one.',
        ),
        'remoteCaching?': type({
          'enabled?': type('boolean').describe('Enable or disable remote caching for the team.'),
          '+': 'reject',
        }).describe('Whether or not remote caching is enabled for the team'),
        'saml?': type({
          'enforced?': type('boolean').describe(
            'Require that members of the team use SAML Single Sign-On.',
          ),
          'roles?': type({ '[string]': "'OWNER' | 'MEMBER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'" }),
          '+': 'reject',
        }),
        'sensitiveEnvironmentVariablePolicy?': type('string').describe(
          'Sensitive environment variable policy: one of on, off or default.',
        ),
        'slug?': type('string').describe('A new slug for the team.'),
        '+': 'reject',
      }),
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
                type({
                  'emailInviteCodes?': type(
                    type({
                      'createdAt?': 'number',
                      'email?': 'string',
                      id: 'string',
                      isDSyncUser: 'boolean',
                      role: "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
                    }),
                  ).array(),
                  members: type(
                    type({
                      'accessRequestedAt?': type('number').describe(
                        'Timestamp in milliseconds for when this team member was accepted by an owner.',
                      ),
                      'avatar?': type('string').describe(
                        'ID of the file for the Avatar of this member.',
                      ),
                      'bitbucket?': type({
                        'accountId?': 'string',
                        'email?': 'string',
                        'login?': 'string',
                        'userId?': 'number',
                      }).describe('Information about the Bitbucket account of this user.'),
                      confirmed: type('boolean').describe(
                        'Boolean that indicates if this member was confirmed by an owner.',
                      ),
                      createdAt: type('number').describe(
                        'Timestamp in milliseconds when this member was added.',
                      ),
                      email: type('string').describe('The email of this member.'),
                      'github?': type({
                        'accountId?': 'string',
                        'email?': 'string',
                        'login?': 'string',
                        'userId?': 'number',
                      }).describe('Information about the GitHub account for this user.'),
                      'gitlab?': type({
                        'accountId?': 'string',
                        'email?': 'string',
                        'login?': 'string',
                        'userId?': 'number',
                      }).describe('Information about the GitLab account of this user.'),
                      'joinedFrom?': type({
                        'commitId?': 'string',
                        'dsyncConnectedAt?': 'number',
                        'dsyncUserId?': 'string',
                        'gitUserId?': 'string | number',
                        'gitUserLogin?': 'string',
                        'idpUserId?': 'string',
                        origin:
                          "'import' | 'gitlab' | 'bitbucket' | 'github' | 'mail' | 'link' | 'teams' | 'saml' | 'dsync' | 'feedback'",
                        'repoId?': 'string',
                        'repoPath?': 'string',
                        'ssoConnectedAt?': 'number',
                        'ssoUserId?': 'string',
                      }).describe(
                        'Map with information about the members origin if they joined by requesting access.',
                      ),
                      'name?': type('string').describe('The name of this user.'),
                      role: type(
                        "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
                      ).describe('Role of this user in the team.'),
                      uid: type('string').describe('The ID of this user.'),
                      username: type('string').describe('The unique username of this user.'),
                    }),
                  ).array(),
                  pagination: type({
                    count: type('number').describe('Amount of items in the current page.'),
                    hasNext: 'boolean',
                    next: type('number | null').describe(
                      'Timestamp that must be used to request the next page.',
                    ),
                    prev: type('number | null').describe(
                      'Timestamp that must be used to request the previous page.',
                    ),
                  }),
                }).describe('Paginated list of members for the team.'),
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
    validator('param', type({ teamId: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit how many teams should be returned'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp in milliseconds to only include members added since then.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp in milliseconds to only include members added until then.'),
        'search?': type('string').describe(
          'Search team members by their name, username, and email.',
        ),
        'role?': type("'OWNER' | 'MEMBER' | 'DEVELOPER' | 'VIEWER'").describe(
          'Only return members with the specified team role.',
        ),
        'excludeProject?': type('string').describe(
          'Exclude members who belong to the specified project.',
        ),
      }),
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
                type({ user: type(AuthUserSchema).or(AuthUserLimitedSchema) }).describe(
                  'Successful response.',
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
