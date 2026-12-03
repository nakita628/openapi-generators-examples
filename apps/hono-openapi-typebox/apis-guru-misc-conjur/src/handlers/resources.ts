import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  RoleTypeSchema,
  BadRequestResponse,
  InadequatePrivilegesResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
  UnprocessableEntityResponse,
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

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    describeRoute({
      description:
        'Lists resources within an organization account.\n\nIn the absence of an `account` query parameter, shows results for the account of the authorization token user.\n\nIf an `account` query parameter is given, shows results for the specified account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters can\nbe combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`."\n',
      operationId: 'showResourcesForAllAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        annotations: Type.Optional(Type.Array(Type.String())),
                        created_at: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        owner: Type.Optional(Type.String()),
                        permissions: Type.Optional(
                          Type.Array(
                            Type.Object({
                              policy: Type.Optional(Type.String()),
                              privilege: Type.Optional(Type.String()),
                              role: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        policy: Type.Optional(Type.String()),
                        policy_versions: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                client_ip: Type.Optional(Type.String()),
                                created_at: Type.Optional(Type.String()),
                                finished_at: Type.Optional(Type.String()),
                                id: Type.Optional(Type.String()),
                                policy_sha256: Type.Optional(Type.String()),
                                policy_text: Type.Optional(Type.String()),
                                role: Type.Optional(Type.String()),
                                version: Type.Optional(Type.Number()),
                              },
                              {
                                examples: [
                                  {
                                    client_ip: '172.19.0.6',
                                    created_at: '2021-03-23T16:37:09.250+00:00',
                                    finished_at: '2021-03-23T16:37:09.435+00:00',
                                    id: 'dev:policy:root',
                                    policy_sha256:
                                      '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                                    policy_text:
                                      '- !variable one/password\n- !variable testSecret\n',
                                    role: 'dev:user:admin',
                                    version: 15,
                                  },
                                ],
                              },
                            ),
                          ),
                        ),
                        restricted_to: Type.Optional(Type.Array(Type.String())),
                        secrets: Type.Optional(
                          Type.Array(
                            Type.Object({
                              expires_at: Type.Optional(Type.String()),
                              version: Type.Optional(Type.Number()),
                            }),
                          ),
                        ),
                      },
                      {
                        examples: [
                          {
                            annotations: [],
                            created_at: '2021-03-23T16:37:14.455+00:00',
                            id: 'dev:policy:conjur/authn-ldap/test',
                            owner: 'dev:user:admin',
                            permissions: [],
                            policy: 'dev:policy:root',
                            policy_versions: [],
                          },
                        ],
                      },
                    ),
                    {
                      examples: [
                        [
                          {
                            annotations: [],
                            created_at: '2021-03-23T16:37:14.455+00:00',
                            id: 'dev:policy:conjur/authn-ldap/test',
                            owner: 'dev:user:admin',
                            permissions: [],
                            policy: 'dev:policy:root',
                            policy_versions: [],
                          },
                        ],
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'The response body contains a list of resources',
        },
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Lists resources within an organization account.',
      tags: ['resources'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(AccountNameSchema),
          kind: Type.Optional(KindSchema),
          search: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'Only returns results that contain this string value',
              examples: ['password'],
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          role: Type.Optional(RoleTypeSchema),
          acting_as: Type.Optional(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account',
    describeRoute({
      description:
        'Lists resources within an organization account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
      operationId: 'showResourcesForAccount',
      responses: {
        '200': { $ref: '#/paths/~1resources/get/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Lists resources within an organization account.',
      tags: ['resources'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ account: AccountNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kind: Type.Optional(KindSchema),
          search: Type.Optional(Paths1resourcesGetParameters2Schema),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          role: Type.Optional(RoleTypeSchema),
          acting_as: Type.Optional(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account/:kind',
    describeRoute({
      description:
        'Lists resources of the same kind within an organization account.\n\nKinds of resources include: policy, user, host, group, layer, or variable\n\nIf a `limit` is given, returns no more than that number of results.\nProviding an `offset` skips a number of resources before returning the rest.\nIn addition, providing an `offset` will give `limit` a default value of 10 if\nnone other is provided. These two parameters can be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
      operationId: 'showResourcesForKind',
      responses: {
        '200': { $ref: '#/paths/~1resources/get/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Lists resources of the same kind within an organization account.',
      tags: ['resources'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account: AccountNameSchema, kind: KindSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Paths1resourcesGetParameters2Schema),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          role: Type.Optional(RoleTypeSchema),
          acting_as: Type.Optional(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account/:kind/:identifier',
    describeRoute({
      description:
        'Details about a single resource.\n\nIf `permitted_roles` and `privilege` are given, Conjur lists the\nroles with the specified privilege on the resource.\n\nIf `check`, `privilege` and `role` are given, Conjur checks if the\nspecified role has the privilege on the resource.\n\nIf `permitted_roles` and `check` are both given, Conjur responds to the `check` call ONLY.\n\n##### Permissions Required\n',
      operationId: 'showResource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1resources/get/responses/200/content/application~1json/schema/items',
              },
            },
          },
          description: 'The response body contains the list of role memberships or permitted roles',
        },
        '204': { description: 'Permissions check was successful' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Shows a description of a single resource.',
      tags: ['resources'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          permitted_roles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          privilege: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'Denotes a type of permission allowed on a resource',
              examples: ['execute'],
            }),
          ),
          check: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          role: Type.Optional(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
