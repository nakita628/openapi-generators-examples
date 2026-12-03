import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      annotations: Schema.optionalKey(Schema.Array(Schema.String)),
                      created_at: Schema.optionalKey(Schema.String),
                      id: Schema.optionalKey(Schema.String),
                      owner: Schema.optionalKey(Schema.String),
                      permissions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            policy: Schema.optionalKey(Schema.String),
                            privilege: Schema.optionalKey(Schema.String),
                            role: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                      policy: Schema.optionalKey(Schema.String),
                      policy_versions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            client_ip: Schema.optionalKey(Schema.String),
                            created_at: Schema.optionalKey(Schema.String),
                            finished_at: Schema.optionalKey(Schema.String),
                            id: Schema.optionalKey(Schema.String),
                            policy_sha256: Schema.optionalKey(Schema.String),
                            policy_text: Schema.optionalKey(Schema.String),
                            role: Schema.optionalKey(Schema.String),
                            version: Schema.optionalKey(Schema.Number),
                          }).annotate({
                            jsonSchemaExamples: [
                              {
                                client_ip: '172.19.0.6',
                                created_at: '2021-03-23T16:37:09.250+00:00',
                                finished_at: '2021-03-23T16:37:09.435+00:00',
                                id: 'dev:policy:root',
                                policy_sha256:
                                  '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                                policy_text: '- !variable one/password\n- !variable testSecret\n',
                                role: 'dev:user:admin',
                                version: 15,
                              },
                            ],
                          }),
                        ),
                      ),
                      restricted_to: Schema.optionalKey(Schema.Array(Schema.String)),
                      secrets: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            expires_at: Schema.optionalKey(Schema.String),
                            version: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                      ),
                    }).annotate({
                      jsonSchemaExamples: [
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
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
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
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(AccountNameSchema),
          kind: Schema.optionalKey(KindSchema),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Only returns results that contain this string value',
              jsonSchemaExamples: ['password'],
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Skips this many items before returning the rest',
                jsonSchemaExamples: [20],
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return no more than this number of results',
                jsonSchemaExamples: [10],
              }),
          ),
          count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Return only the count of results',
                jsonSchemaExamples: [true],
              }),
          ),
          role: Schema.optionalKey(RoleTypeSchema),
          acting_as: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kind: Schema.optionalKey(KindSchema),
          search: Schema.optionalKey(Paths1resourcesGetParameters2Schema),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Skips this many items before returning the rest',
                jsonSchemaExamples: [20],
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return no more than this number of results',
                jsonSchemaExamples: [10],
              }),
          ),
          count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Return only the count of results',
                jsonSchemaExamples: [true],
              }),
          ),
          role: Schema.optionalKey(RoleTypeSchema),
          acting_as: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema, kind: KindSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Paths1resourcesGetParameters2Schema),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Skips this many items before returning the rest',
                jsonSchemaExamples: [20],
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return no more than this number of results',
                jsonSchemaExamples: [10],
              }),
          ),
          count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Return only the count of results',
                jsonSchemaExamples: [true],
              }),
          ),
          role: Schema.optionalKey(RoleTypeSchema),
          acting_as: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permitted_roles: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          privilege: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Denotes a type of permission allowed on a resource',
              jsonSchemaExamples: ['execute'],
            }),
          ),
          check: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Checks whether a role has a privilege on a resource.',
                jsonSchemaExamples: [true],
              }),
          ),
          role: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
