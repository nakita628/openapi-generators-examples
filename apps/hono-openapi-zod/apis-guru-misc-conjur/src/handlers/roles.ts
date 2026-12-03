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

export const rolesHandler = new Hono()
  .get(
    '/roles/:account/:kind/:identifier',
    describeRoute({
      description:
        'Gets detailed information about a specific role, including the role members.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\n##### Listing members\n\nIf `members` is provided, you will get the members of a role.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give limit a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is true, returns only the number of items in the list.\n\n##### Text search\n\nIf the search parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weights results so that\nthose with matching id or a matching value of an annotation called name appear first, then\nthose with another matching annotation value, and finally those with a matching kind.\n\n##### Parameter Priority\n\nIf Conjur is given any combination of optional parameters, it responds with ONLY results\nfor the parameter of the highest priority.\n\n1. `graph`\n2. `all`\n3. `memberships`\n4. `members`\n',
      operationId: 'showRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({})
                  .meta({
                    examples: [
                      {
                        created_at: '2020-12-31:12:34:56.789+00:00',
                        id: 'myorg:user:admin',
                        members: [],
                      },
                    ],
                  }),
              ),
            },
          },
          description: 'The response body contains the requested role(s)/member(s)',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Get role information',
      tags: ['roles'],
    }),
    validator(
      'param',
      z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    validator(
      'query',
      z.object({
        all: z.string().exactOptional(),
        memberships: z.string().exactOptional(),
        members: z.string().exactOptional(),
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
        search: z
          .string()
          .min(1)
          .meta({ examples: ['user'] })
          .exactOptional(),
        graph: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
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
  .post(
    '/roles/:account/:kind/:identifier',
    describeRoute({
      description:
        'Updates or modifies an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be added as a member of the role specified in the endpoint URI.\n',
      operationId: 'addMemberToRole',
      responses: {
        '204': { description: 'Member was added to role successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Update or modify an existing role membership',
      tags: ['roles'],
    }),
    validator(
      'param',
      z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    validator('query', z.object({ members: z.string(), member: RoleTypeSchema })),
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
  .delete(
    '/roles/:account/:kind/:identifier',
    describeRoute({
      description:
        'Deletes an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be removed as a member of the role specified in the endpoint URI.\n',
      operationId: 'removeMemberFromRole',
      responses: {
        '204': { description: 'Member was deleted from role successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Deletes an existing role membership',
      tags: ['roles'],
    }),
    validator(
      'param',
      z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    validator('query', z.object({ members: z.string(), member: RoleTypeSchema })),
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
