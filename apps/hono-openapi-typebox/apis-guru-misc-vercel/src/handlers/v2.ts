import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthUserSchema,
  AuthUserLimitedSchema,
  PaginationSchema,
  TeamSchema,
  TeamLimitedSchema,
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

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    describeRoute({
      description: 'Delete an Alias with the specified ID.',
      operationId: 'deleteAlias',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Literal('SUCCESS') })),
              ),
            },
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
      toStandardSchemaV1(
        Type.Object({
          aliasId: Type.Union([Type.String()], {
            description: 'The ID or alias that will be removed',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Literal('command'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          serial: Type.String(),
                        }),
                        type: Type.Literal('deployment-state'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          serial: Type.String(),
                        }),
                        type: Type.Literal('delimiter'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          created: Type.Number(),
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Literal('exit'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          requestId: Type.Optional(Type.String()),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Literal('middleware'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          requestId: Type.Optional(Type.String()),
                          serial: Type.String(),
                          statusCode: Type.Optional(Type.Number()),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Union([
                          Type.Literal('delimiter'),
                          Type.Literal('command'),
                          Type.Literal('stdout'),
                          Type.Literal('stderr'),
                          Type.Literal('exit'),
                          Type.Literal('deployment-state'),
                          Type.Literal('middleware'),
                          Type.Literal('middleware-invocation'),
                          Type.Literal('edge-function-invocation'),
                          Type.Literal('fatal'),
                        ]),
                      }),
                    ]),
                  ),
                ),
              ),
            },
            'application/stream+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        serial: Type.String(),
                        text: Type.Optional(Type.String()),
                      }),
                      type: Type.Literal('command'),
                    }),
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Object({
                          entrypoint: Type.Optional(Type.String()),
                          name: Type.String(),
                          path: Type.Optional(Type.String()),
                          step: Type.Optional(Type.String()),
                          type: Type.String(),
                        }),
                        serial: Type.String(),
                      }),
                      type: Type.Literal('deployment-state'),
                    }),
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Object({
                          entrypoint: Type.Optional(Type.String()),
                          name: Type.String(),
                          path: Type.Optional(Type.String()),
                          step: Type.Optional(Type.String()),
                          type: Type.String(),
                        }),
                        serial: Type.String(),
                      }),
                      type: Type.Literal('delimiter'),
                    }),
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        created: Type.Number(),
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        serial: Type.String(),
                        text: Type.Optional(Type.String()),
                      }),
                      type: Type.Literal('exit'),
                    }),
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Object({
                          entrypoint: Type.Optional(Type.String()),
                          name: Type.String(),
                          path: Type.Optional(Type.String()),
                          step: Type.Optional(Type.String()),
                          type: Type.String(),
                        }),
                        requestId: Type.Optional(Type.String()),
                        serial: Type.String(),
                        text: Type.Optional(Type.String()),
                      }),
                      type: Type.Literal('middleware'),
                    }),
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Object({
                          entrypoint: Type.Optional(Type.String()),
                          name: Type.String(),
                          path: Type.Optional(Type.String()),
                          step: Type.Optional(Type.String()),
                          type: Type.String(),
                        }),
                        requestId: Type.Optional(Type.String()),
                        serial: Type.String(),
                        statusCode: Type.Optional(Type.Number()),
                        text: Type.Optional(Type.String()),
                      }),
                      type: Type.Union([
                        Type.Literal('delimiter'),
                        Type.Literal('command'),
                        Type.Literal('stdout'),
                        Type.Literal('stderr'),
                        Type.Literal('exit'),
                        Type.Literal('deployment-state'),
                        Type.Literal('middleware'),
                        Type.Literal('middleware-invocation'),
                        Type.Literal('edge-function-invocation'),
                        Type.Literal('fatal'),
                      ]),
                    }),
                    Type.Union([
                      Type.Object({}),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Literal('command'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          serial: Type.String(),
                        }),
                        type: Type.Literal('deployment-state'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          serial: Type.String(),
                        }),
                        type: Type.Literal('delimiter'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          created: Type.Number(),
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Literal('exit'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          requestId: Type.Optional(Type.String()),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Literal('middleware'),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          requestId: Type.Optional(Type.String()),
                          serial: Type.String(),
                          statusCode: Type.Optional(Type.Number()),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Union([
                          Type.Literal('delimiter'),
                          Type.Literal('command'),
                          Type.Literal('stdout'),
                          Type.Literal('stderr'),
                          Type.Literal('exit'),
                          Type.Literal('deployment-state'),
                          Type.Literal('middleware'),
                          Type.Literal('middleware-invocation'),
                          Type.Literal('edge-function-invocation'),
                          Type.Literal('fatal'),
                        ]),
                      }),
                    ]),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          idOrUrl: Type.String({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('backward'), Type.Literal('forward')], {
              description: 'Order of the returned events based on the timestamp.',
              examples: ['backward'],
              default: 'forward',
            }),
          ),
          follow: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], {
              description: 'When enabled, this endpoint will return live events as they happen.',
              examples: [1],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({ description: 'Deployment build ID.', examples: ['bld_cotnkcr76'] }),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          statusCode: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.String(),
              ],
              { description: 'HTTP status code range to filter events by.', examples: ['5xx'] },
            ),
          ),
          delimiter: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] }),
          ),
          builds: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] })),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    aliases: Type.Array(
                      Type.Object(
                        {
                          alias: Type.String({
                            description:
                              'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                            examples: ['my-alias.vercel.app'],
                          }),
                          created: Type.String({
                            format: 'date-time',
                            description: 'The date when the alias was created',
                            examples: ['2017-04-26T23:00:34.232Z'],
                          }),
                          protectionBypass: Type.Optional(
                            Type.Record(Type.String(), Type.String(), {
                              description: 'Construct a type with a set of properties K of type T',
                            }),
                          ),
                          redirect: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Target destination domain for redirect when the alias is a redirect',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          uid: Type.String({
                            description: 'The unique identifier of the alias',
                            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
                          }),
                        },
                        { description: 'A list of the aliases assigned to the deployment' },
                      ),
                      { description: 'A list of the aliases assigned to the deployment' },
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    alias: Type.String({
                      description: 'The assigned alias name',
                      examples: ['my-alias.vercel.app'],
                    }),
                    created: Type.String({
                      format: 'date-time',
                      description: 'The date when the alias was created',
                      examples: ['2017-04-26T23:00:34.232Z'],
                    }),
                    oldDeploymentId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The unique identifier of the previously aliased deployment, only received when the alias was used before',
                          examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    uid: Type.String({
                      description: 'The unique identifier of the alias',
                      examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([Type.String()], {
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          alias: Type.Optional(
            Type.String({
              description: 'The alias we want to assign to the deployment defined in the URL',
              examples: ['my-alias.vercel.app'],
            }),
          ),
          redirect: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
                examples: [null],
              }),
              Type.Null(),
            ]),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ uid: Type.String(), updated: Type.Number() }),
                    Type.Object({
                      uid: Type.String({
                        description: 'The id of the newly created DNS record',
                        examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'],
                      }),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The domain used to create the DNS record.',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('A', { description: 'Must be of type `A`.' }),
              value: Type.String({
                format: 'ipv4',
                description: 'The record value must be a valid IPv4 address.',
                examples: ['192.0.2.42'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('AAAA', { description: 'Must be of type `AAAA`.' }),
              value: Type.String({
                format: 'ipv6',
                description: 'An AAAA record pointing to an IPv6 address.',
                examples: ['2001:DB8::42'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('ALIAS', { description: 'Must be of type `ALIAS`.' }),
              value: Type.String({
                description:
                  'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
                examples: ['cname.vercel-dns.com'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('CAA', { description: 'Must be of type `CAA`.' }),
              value: Type.String({
                description:
                  'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
                examples: ['0 issue \\"letsencrypt.org\\"'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('CNAME', { description: 'Must be of type `CNAME`.' }),
              value: Type.Optional(
                Type.String({
                  description: 'A CNAME record mapping to another domain name.',
                  examples: ['cname.vercel-dns.com'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              mxPriority: Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('MX', { description: 'Must be of type `MX`.' }),
              value: Type.String({
                description:
                  'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
                examples: ['10 mail.example.com.'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
              }),
              srv: Type.Object(
                {
                  port: Type.Union([
                    Type.Number({ minimum: 0, maximum: 65535, examples: [5000] }),
                    Type.Null(),
                  ]),
                  priority: Type.Union([
                    Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
                    Type.Null(),
                  ]),
                  target: Type.Optional(Type.String({ examples: ['host.example.com'] })),
                  weight: Type.Union([
                    Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
                    Type.Null(),
                  ]),
                },
                { additionalProperties: false },
              ),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('SRV', { description: 'Must be of type `SRV`.' }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
              }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('TXT', { description: 'Must be of type `TXT`.' }),
              value: Type.String({
                description: 'A TXT record containing arbitrary text.',
                examples: ['hello'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({ description: 'A subdomain name.', examples: ['subdomain'] }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              type: Type.Literal('NS', { description: 'Must be of type `NS`.' }),
              value: Type.Optional(
                Type.String({ description: 'An NS domain value.', examples: ['ns1.example.com'] }),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({ examples: ['example.com'] }),
          recordId: Type.String({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      urls: Type.Array(Type.String(), {
                        description: 'Array of URLs where the file was updated',
                        examples: [['example-upload.aws.com']],
                      }),
                    }),
                    Type.Object({}),
                  ]),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-length': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'x-vercel-digest': Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'The file SHA1 used to check the integrity',
            }),
          ),
          'x-now-digest': Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'The file SHA1 used to check the integrity',
              deprecated: true,
            }),
          ),
          'x-now-size': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      branch: Type.Optional(
                        Type.String({
                          description: 'The branch regexp of log drain',
                          examples: ['feature/*'],
                        }),
                      ),
                      clientId: Type.Optional(
                        Type.String({
                          description:
                            'The oauth2 client application id that created this log drain',
                          examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
                        }),
                      ),
                      configurationId: Type.Optional(
                        Type.String({
                          description: 'The client configuration this log drain was created with',
                          examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
                        }),
                      ),
                      createdAt: Type.Number({
                        description: 'A timestamp that tells you when the log drain was created',
                        examples: [1558531915505],
                      }),
                      createdFrom: Type.Optional(
                        Type.Union([Type.Literal('self-served'), Type.Literal('integration')], {
                          description:
                            'Whether the log drain was created by an integration or by a user',
                          examples: ['integration'],
                        }),
                      ),
                      deliveryFormat: Type.Optional(
                        Type.Union(
                          [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                          { description: 'The delivery log format', examples: ['json'] },
                        ),
                      ),
                      environment: Type.Optional(
                        Type.Union([Type.Literal('production'), Type.Literal('preview')], {
                          description: 'The environment of log drain',
                          examples: ['production'],
                        }),
                      ),
                      headers: Type.Optional(
                        Type.Record(Type.String(), Type.String(), {
                          description: 'Construct a type with a set of properties K of type T',
                          examples: ['{"Authorization": "Bearer 123"}'],
                        }),
                      ),
                      id: Type.String({
                        description:
                          'The unique identifier of the log drain. Always prefixed with `ld_`',
                        examples: ['ld_nBuA7zCID8g4QZ8g'],
                      }),
                      name: Type.String({
                        description: 'The name of the log drain',
                        examples: ['My first log drain'],
                      }),
                      ownerId: Type.String({
                        description:
                          'The identifier of the team or user whose events will trigger the log drain',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                      projectId: Type.Optional(
                        Type.Union([
                          Type.String({
                            examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      projectIds: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'The identifier of the projects this log drain is associated with',
                          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                        }),
                      ),
                      sources: Type.Optional(
                        Type.Array(
                          Type.Union(
                            [
                              Type.Literal('static'),
                              Type.Literal('lambda'),
                              Type.Literal('build'),
                              Type.Literal('edge'),
                              Type.Literal('external'),
                            ],
                            {
                              description:
                                'The sources from which logs are currently being delivered to this log drain.',
                              examples: [['build', 'edge']],
                            },
                          ),
                          {
                            description:
                              'The sources from which logs are currently being delivered to this log drain.',
                            examples: [['build', 'edge']],
                          },
                        ),
                      ),
                      type: Type.Union(
                        [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                        { description: 'The type of log format', examples: ['json'] },
                      ),
                      url: Type.String({
                        description: 'The URL to call when logs are generated',
                        examples: ['https://example.com/log-drain'],
                      }),
                    }),
                  ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    branch: Type.Optional(
                      Type.String({
                        description: 'The branch regexp of log drain',
                        examples: ['feature/*'],
                      }),
                    ),
                    clientId: Type.Optional(
                      Type.String({
                        description: 'The oauth2 client application id that created this log drain',
                        examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
                      }),
                    ),
                    configurationId: Type.Optional(
                      Type.String({
                        description: 'The client configuration this log drain was created with',
                        examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
                      }),
                    ),
                    createdAt: Type.Number({
                      description: 'A timestamp that tells you when the log drain was created',
                      examples: [1558531915505],
                    }),
                    createdFrom: Type.Optional(
                      Type.Union([Type.Literal('self-served'), Type.Literal('integration')], {
                        description:
                          'Whether the log drain was created by an integration or by a user',
                        examples: ['integration'],
                      }),
                    ),
                    deliveryFormat: Type.Optional(
                      Type.Union(
                        [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                        { description: 'The delivery log format', examples: ['json'] },
                      ),
                    ),
                    environment: Type.Optional(
                      Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                        description: 'The environment of log drain',
                        examples: ['production'],
                      }),
                    ),
                    headers: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                        examples: ['{"Authorization": "Bearer 123"}'],
                      }),
                    ),
                    id: Type.String({
                      description:
                        'The unique identifier of the log drain. Always prefixed with `ld_`',
                      examples: ['ld_nBuA7zCID8g4QZ8g'],
                    }),
                    name: Type.String({
                      description: 'The name of the log drain',
                      examples: ['My first log drain'],
                    }),
                    ownerId: Type.String({
                      description:
                        'The identifier of the team or user whose events will trigger the log drain',
                      examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                    }),
                    projectId: Type.Optional(
                      Type.Union([
                        Type.String({
                          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    projectIds: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The identifier of the projects this log drain is associated with',
                        examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                      }),
                    ),
                    sources: Type.Optional(
                      Type.Array(
                        Type.Union(
                          [
                            Type.Literal('static'),
                            Type.Literal('lambda'),
                            Type.Literal('build'),
                            Type.Literal('edge'),
                            Type.Literal('external'),
                          ],
                          {
                            description:
                              'The sources from which logs are currently being delivered to this log drain.',
                            examples: [['build', 'edge']],
                          },
                        ),
                        {
                          description:
                            'The sources from which logs are currently being delivered to this log drain.',
                          examples: [['build', 'edge']],
                        },
                      ),
                    ),
                    type: Type.Union(
                      [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')],
                      { description: 'The type of log format', examples: ['json'] },
                    ),
                    url: Type.String({
                      description: 'The URL to call when logs are generated',
                      examples: ['https://example.com/log-drain'],
                    }),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          branch: Type.Optional(
            Type.String({ description: 'The branch regexp of log drain', examples: ['feature/*'] }),
          ),
          deliveryFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')], {
              description: 'The delivery log format',
              examples: ['json'],
            }),
          ),
          environment: Type.Optional(
            Type.Union([Type.Literal('preview'), Type.Literal('production')], {
              description: 'The environment of log drain',
              examples: ['production'],
            }),
          ),
          headers: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Headers to be sent together with the request',
            }),
          ),
          name: Type.String({
            pattern: '^[A-z0-9_ -]+$',
            maxLength: 100,
            description: 'The name of the log drain',
            examples: ['My first log drain'],
          }),
          projectIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
          ),
          secret: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9_ -]+$',
              maxLength: 100,
              description:
                'A secret to sign log drain notification headers so a consumer can verify their authenticity',
              examples: ['a1Xsfd325fXcs'],
            }),
          ),
          sources: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('static'),
                Type.Literal('lambda'),
                Type.Literal('build'),
                Type.Literal('edge'),
                Type.Literal('external'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          url: Type.String({
            format: 'uri',
            pattern: '^(https?|syslog\\\\+tls|syslog)://',
            description:
              'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
            examples: ['https://example.com/log-drain'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    created: Type.Number({
                      description: 'The date when the secret was created.',
                      examples: ['2021-02-10T13:11:49.180Z'],
                    }),
                    name: Type.String({
                      description: 'The name of the deleted secret.',
                      examples: ['my-api-key'],
                    }),
                    uid: Type.String({
                      description: 'The unique identifier of the deleted secret.',
                      examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The name or the unique identifier to which the secret belongs to.',
            examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    created: Type.String({
                      format: 'date-time',
                      description: 'The date when the secret was created.',
                      examples: ['2021-02-10T13:11:49.180Z'],
                    }),
                    createdAt: Type.Optional(
                      Type.Number({
                        description: 'Timestamp for when the secret was created.',
                        examples: [1609492210000],
                      }),
                    ),
                    decryptable: Type.Optional(
                      Type.Boolean({
                        description:
                          'Indicates whether the secret value can be decrypted after it has been created.',
                        examples: [true],
                      }),
                    ),
                    name: Type.String({
                      description: 'The name of the secret.',
                      examples: ['my-api-key'],
                    }),
                    projectId: Type.Optional(
                      Type.String({
                        description:
                          'The unique identifier of the project which the secret belongs to.',
                        examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
                      }),
                    ),
                    teamId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The unique identifier of the team the secret was created for.',
                          examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    uid: Type.String({
                      description: 'The unique identifier of the secret.',
                      examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
                    }),
                    userId: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the user who created the secret.',
                        examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                      }),
                    ),
                    value: Type.Object({
                      data: Type.Optional(Type.Array(Type.Number())),
                      type: Type.Optional(Type.Literal('Buffer')),
                    }),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            decryptable: Type.Optional(
              Type.Boolean({
                description: 'Whether the secret value can be decrypted after it has been created.',
                examples: [true],
              }),
            ),
            name: Type.String({
              description: 'The name of the secret (max 100 characters).',
              examples: ['my-api-key'],
            }),
            projectId: Type.Optional(
              Type.String({
                description: 'Associate a secret to a project.',
                examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
                deprecated: true,
              }),
            ),
            value: Type.String({
              description: 'The value of the new secret.',
              examples: ['some secret value'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    created: Type.String({
                      format: 'date-time',
                      description: 'Enables basic storage and retrieval of dates and times.',
                    }),
                    name: Type.String(),
                    oldName: Type.String(),
                    uid: Type.String(),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the secret.', examples: ['my-api-key'] }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              description: 'The name of the new secret.',
              examples: ['my-api-key'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      pagination: PaginationSchema,
                      teams: Type.Array(Type.Union([TeamSchema, TeamLimitedSchema])),
                    },
                    { description: 'A paginated list of teams.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ slug: Type.Optional(Type.String()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            avatar: Type.Optional(
              Type.String({ description: 'The hash value of an uploaded image.' }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 140,
                description: 'A short text that describes the team.',
                examples: ['Our mission is to make cloud computing accessible to everyone'],
              }),
            ),
            emailDomain: Type.Optional(
              Type.Union([Type.String({ examples: ['example.com'] }), Type.Null()]),
            ),
            enablePreviewFeedback: Type.Optional(
              Type.String({
                description: 'Enable preview comments: one of on, off or default.',
                examples: ['on'],
              }),
            ),
            migrateExistingEnvVariablesToSensitive: Type.Optional(
              Type.Boolean({
                description:
                  'Runs a task that migrates all existing environment variables to sensitive environment variables.',
                examples: [false],
              }),
            ),
            name: Type.Optional(
              Type.String({
                maxLength: 256,
                description: 'The name of the team.',
                examples: ['My Team'],
              }),
            ),
            previewDeploymentSuffix: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Suffix that will be used for all preview deployments.',
                  examples: ['example.dev'],
                }),
                Type.Null(),
              ]),
            ),
            regenerateInviteCode: Type.Optional(
              Type.Boolean({
                description: 'Create a new invite code and replace the current one.',
                examples: [true],
              }),
            ),
            remoteCaching: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Optional(
                    Type.Boolean({
                      description: 'Enable or disable remote caching for the team.',
                      examples: [true],
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Whether or not remote caching is enabled for the team',
                },
              ),
            ),
            saml: Type.Optional(
              Type.Object(
                {
                  enforced: Type.Optional(
                    Type.Boolean({
                      description: 'Require that members of the team use SAML Single Sign-On.',
                      examples: [true],
                    }),
                  ),
                  roles: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Literal('OWNER'),
                        Type.Literal('MEMBER'),
                        Type.Literal('VIEWER'),
                        Type.Literal('DEVELOPER'),
                        Type.Literal('BILLING'),
                      ]),
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            sensitiveEnvironmentVariablePolicy: Type.Optional(
              Type.String({
                description: 'Sensitive environment variable policy: one of on, off or default.',
                examples: ['on'],
              }),
            ),
            slug: Type.Optional(
              Type.String({ description: 'A new slug for the team.', examples: ['my-team'] }),
            ),
          },
          { additionalProperties: false },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      emailInviteCodes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            createdAt: Type.Optional(Type.Number()),
                            email: Type.Optional(Type.String()),
                            id: Type.String(),
                            isDSyncUser: Type.Boolean(),
                            role: Type.Union([
                              Type.Literal('MEMBER'),
                              Type.Literal('OWNER'),
                              Type.Literal('VIEWER'),
                              Type.Literal('DEVELOPER'),
                              Type.Literal('BILLING'),
                            ]),
                          }),
                        ),
                      ),
                      members: Type.Array(
                        Type.Object({
                          accessRequestedAt: Type.Optional(
                            Type.Number({
                              description:
                                'Timestamp in milliseconds for when this team member was accepted by an owner.',
                              examples: [1588820733602],
                            }),
                          ),
                          avatar: Type.Optional(
                            Type.String({
                              description: 'ID of the file for the Avatar of this member.',
                              examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'],
                            }),
                          ),
                          bitbucket: Type.Optional(
                            Type.Object(
                              {
                                accountId: Type.Optional(Type.String()),
                                email: Type.Optional(Type.String()),
                                login: Type.Optional(Type.String()),
                                userId: Type.Optional(Type.Number()),
                              },
                              {
                                description:
                                  'Information about the Bitbucket account of this user.',
                              },
                            ),
                          ),
                          confirmed: Type.Boolean({
                            description:
                              'Boolean that indicates if this member was confirmed by an owner.',
                            examples: [true],
                          }),
                          createdAt: Type.Number({
                            description: 'Timestamp in milliseconds when this member was added.',
                            examples: [1588720733602],
                          }),
                          email: Type.String({
                            description: 'The email of this member.',
                            examples: ['jane.doe@example.com'],
                          }),
                          github: Type.Optional(
                            Type.Object(
                              {
                                accountId: Type.Optional(Type.String()),
                                email: Type.Optional(Type.String()),
                                login: Type.Optional(Type.String()),
                                userId: Type.Optional(Type.Number()),
                              },
                              {
                                description: 'Information about the GitHub account for this user.',
                              },
                            ),
                          ),
                          gitlab: Type.Optional(
                            Type.Object(
                              {
                                accountId: Type.Optional(Type.String()),
                                email: Type.Optional(Type.String()),
                                login: Type.Optional(Type.String()),
                                userId: Type.Optional(Type.Number()),
                              },
                              { description: 'Information about the GitLab account of this user.' },
                            ),
                          ),
                          joinedFrom: Type.Optional(
                            Type.Object(
                              {
                                commitId: Type.Optional(Type.String()),
                                dsyncConnectedAt: Type.Optional(Type.Number()),
                                dsyncUserId: Type.Optional(Type.String()),
                                gitUserId: Type.Optional(
                                  Type.Union([Type.String(), Type.Number()]),
                                ),
                                gitUserLogin: Type.Optional(Type.String()),
                                idpUserId: Type.Optional(Type.String()),
                                origin: Type.Union([
                                  Type.Literal('import'),
                                  Type.Literal('gitlab'),
                                  Type.Literal('bitbucket'),
                                  Type.Literal('github'),
                                  Type.Literal('mail'),
                                  Type.Literal('link'),
                                  Type.Literal('teams'),
                                  Type.Literal('saml'),
                                  Type.Literal('dsync'),
                                  Type.Literal('feedback'),
                                ]),
                                repoId: Type.Optional(Type.String()),
                                repoPath: Type.Optional(Type.String()),
                                ssoConnectedAt: Type.Optional(Type.Number()),
                                ssoUserId: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'Map with information about the members origin if they joined by requesting access.',
                              },
                            ),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of this user.',
                              examples: ['Jane Doe'],
                            }),
                          ),
                          role: Type.Union(
                            [
                              Type.Literal('MEMBER'),
                              Type.Literal('OWNER'),
                              Type.Literal('VIEWER'),
                              Type.Literal('DEVELOPER'),
                              Type.Literal('BILLING'),
                            ],
                            { description: 'Role of this user in the team.', examples: ['OWNER'] },
                          ),
                          uid: Type.String({
                            description: 'The ID of this user.',
                            examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
                          }),
                          username: Type.String({
                            description: 'The unique username of this user.',
                            examples: ['jane-doe'],
                          }),
                        }),
                      ),
                      pagination: Type.Object({
                        count: Type.Number({
                          description: 'Amount of items in the current page.',
                          examples: [20],
                        }),
                        hasNext: Type.Boolean(),
                        next: Type.Union([
                          Type.Number({
                            description: 'Timestamp that must be used to request the next page.',
                            examples: [1540095775951],
                          }),
                          Type.Null(),
                        ]),
                        prev: Type.Union([
                          Type.Number({
                            description:
                              'Timestamp that must be used to request the previous page.',
                            examples: [1540095775951],
                          }),
                          Type.Null(),
                        ]),
                      }),
                    },
                    { description: 'Paginated list of members for the team.' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(
            Type.String({ description: 'Search team members by their name, username, and email.' }),
          ),
          role: Type.Optional(
            Type.Union(
              [
                Type.Literal('OWNER'),
                Type.Literal('MEMBER'),
                Type.Literal('DEVELOPER'),
                Type.Literal('VIEWER'),
              ],
              {
                description: 'Only return members with the specified team role.',
                examples: ['OWNER'],
              },
            ),
          ),
          excludeProject: Type.Optional(
            Type.String({ description: 'Exclude members who belong to the specified project.' }),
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
                toStandardSchemaV1(
                  Type.Object(
                    { user: Type.Union([AuthUserSchema, AuthUserLimitedSchema]) },
                    { description: 'Successful response.' },
                  ),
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
