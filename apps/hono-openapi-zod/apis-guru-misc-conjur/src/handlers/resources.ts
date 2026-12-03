import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .array(
                    z
                      .object({
                        annotations: z.array(z.string()).exactOptional(),
                        created_at: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        owner: z.string().exactOptional(),
                        permissions: z
                          .array(
                            z.object({
                              policy: z.string().exactOptional(),
                              privilege: z.string().exactOptional(),
                              role: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        policy: z.string().exactOptional(),
                        policy_versions: z
                          .array(
                            z
                              .object({
                                client_ip: z.string().exactOptional(),
                                created_at: z.string().exactOptional(),
                                finished_at: z.string().exactOptional(),
                                id: z.string().exactOptional(),
                                policy_sha256: z.string().exactOptional(),
                                policy_text: z.string().exactOptional(),
                                role: z.string().exactOptional(),
                                version: z.number().exactOptional(),
                              })
                              .meta({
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
                              }),
                          )
                          .exactOptional(),
                        restricted_to: z.array(z.string()).exactOptional(),
                        secrets: z
                          .array(
                            z.object({
                              expires_at: z.string().exactOptional(),
                              version: z.number().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .meta({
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
                      }),
                  )
                  .meta({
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
                  }),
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
      z.object({
        account: AccountNameSchema.exactOptional(),
        kind: KindSchema.exactOptional(),
        search: z
          .string()
          .min(1)
          .meta({
            description: 'Only returns results that contain this string value',
            examples: ['password'],
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return no more than this number of results', examples: [10] })
          .exactOptional(),
        count: z
          .stringbool()
          .meta({ description: 'Return only the count of results', examples: [true] })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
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
    validator('param', z.object({ account: AccountNameSchema })),
    validator(
      'query',
      z.object({
        kind: KindSchema.exactOptional(),
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return no more than this number of results', examples: [10] })
          .exactOptional(),
        count: z
          .stringbool()
          .meta({ description: 'Return only the count of results', examples: [true] })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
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
    validator('param', z.object({ account: AccountNameSchema, kind: KindSchema })),
    validator(
      'query',
      z.object({
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return no more than this number of results', examples: [10] })
          .exactOptional(),
        count: z
          .stringbool()
          .meta({ description: 'Return only the count of results', examples: [true] })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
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
      z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    validator(
      'query',
      z.object({
        permitted_roles: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        privilege: z
          .string()
          .min(1)
          .meta({
            description: 'Denotes a type of permission allowed on a resource',
            examples: ['execute'],
          })
          .exactOptional(),
        check: z
          .stringbool()
          .meta({
            description: 'Checks whether a role has a privilege on a resource.',
            examples: [true],
          })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
