import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountResponseSchema,
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  CreatenewappkeyResponseSchema,
  GetappkeysfromaccountSchema,
  ListRolesResponseSchema,
  ListUsersResponseSchema,
  StoreItemsSchema,
  UpdateappkeyRequestSchema,
  VLMErrorSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/license-manager/site/pvt/logins/list/paged',
    describeRoute({
      description:
        'Returns a list of registered users. The response is divided in pages. The query parameter `numItems` defines the number of items in each page, and consequently the amount of pages for the whole list.',
      operationId: 'GetListUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  {
                    accountNames: [],
                    email: 'mynewuser@mydomain.com',
                    id: 'a404870467d24533a085a6b3c6a5a320',
                    isAdmin: false,
                    isBlocked: false,
                    isReliable: false,
                    name: 'testuser',
                    roles: [],
                  },
                ],
                paging: { page: 1, pages: 1, perPage: 1, total: 1 },
              },
              schema: resolver(Schema.toStandardSchemaV1(ListUsersResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Get List of Users',
      tags: ['User'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          sortType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    describeRoute({
      description:
        'Returns a list of available roles. The response is divided in pages. The query parameter `numItems` defines the number of items in each page, and consequently the amount of pages for the whole list.',
      operationId: 'GetListRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  {
                    id: 957,
                    isAdmin: false,
                    logins: null,
                    name: 'Call center operator',
                    products: [
                      {
                        categoryId: null,
                        categoryName: null,
                        consoleUrlMask: null,
                        description: null,
                        id: null,
                        name: 'Catalog',
                        productResources: null,
                        url: null,
                        urlConfiguration: null,
                        webApiUrlMask: null,
                      },
                      {
                        categoryId: null,
                        categoryName: null,
                        consoleUrlMask: null,
                        description: null,
                        id: null,
                        name: 'OMS',
                        productResources: null,
                        url: null,
                        urlConfiguration: null,
                        webApiUrlMask: null,
                      },
                    ],
                    resources: null,
                    roleType: 0,
                  },
                ],
                paging: { page: 1, pages: 1, perPage: 1, total: 1 },
              },
              schema: resolver(Schema.toStandardSchemaV1(ListRolesResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Get List of Roles',
      tags: ['Roles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numItems: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
          sortType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/license-manager/users',
    describeRoute({
      deprecated: false,
      description:
        'Allows you to create a user by providing an email (mandatory) and name (optional). The email must be in a valid format. The success response will contain the generated `userId` for that user.',
      operationId: 'CreateUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                email: 'mynewuser@mydomain.com',
                id: 'a404870467d24533a085a6b3c6a5a320',
                name: 'testuser',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Email of user' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of user' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of user' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '400': {
          content: {
            'application/json': {
              example: { Message: 'Invalid email' },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Create User',
      tags: ['User'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId',
    describeRoute({
      deprecated: false,
      description:
        'Allows you to get a user from the database, using the `userId` as the identifier.',
      operationId: 'GetUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                email: 'mynewuser@mydomain.com',
                id: 'a404870467d24533a085a6b3c6a5a320',
                name: 'testuser',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Email of user' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of user' })),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of user' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '400': {
          content: {
            'application/json': {
              example: { Message: 'Invalid UserId' },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
        '405': {
          description:
            'Method Not Allowed - A null `userId` sends the request to a path that is not allowed.',
          headers: {},
        },
      },
      summary: 'Get User',
      tags: ['User'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    describeRoute({
      deprecated: false,
      description: 'Gets roles of a particular user or application key.',
      operationId: 'GetRolesbyUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { id: 957, name: 'Call center operator' },
                { id: 1, name: 'Owner (Admin Super)' },
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'ID of role',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of role' }),
                      ),
                    }),
                  ).annotate({ description: 'Array of role objects' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Get Roles by User/appKey',
      tags: ['Roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    describeRoute({
      deprecated: false,
      description:
        "Allows you to add roles to a particular user or application key by specifying the list of roles' IDs on the request's body.",
      operationId: 'PutRolesinUser',
      responses: {
        '204': {
          description: 'Success - A no-content response, but the roles were added successfully.',
          headers: {},
        },
        '400': {
          content: {
            'application/json': {
              example: { Message: 'Roles list contains roles that do not exist in this account' },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad Request - A userId or role list with invalid format. The message on the body of the response will contain further information.',
          headers: {},
        },
        '500': {
          content: {
            'application/json': {
              example: { Message: 'Unexpected error' },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description:
            'Unexpected error - One possible reason is that the userId is not present on the database.',
          headers: {},
        },
      },
      summary: 'Put Roles in User/appKey',
      tags: ['Roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
          description: 'Array containing IDs of the roles',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    describeRoute({
      deprecated: false,
      description:
        "Allows you to remove a role from a specific user or application key. This method only allows the removal of one role per request. The role's ID must be specified on the request path, not on the request body.\n\r\n\r> Note that a successful response returns a `204` response with an empty body. A deletion on a role or user that does not exist will also return a `204`. Thus, this method should not be used to verify the existence of a specific user or role.",
      operationId: 'RemoveRolefromUser',
      responses: {
        '204': {
          description:
            'Success - A no-content response, but the role deletion was performed successfully.',
          headers: {},
        },
        '400': {
          content: {
            'application/json': {
              example: { Message: 'Invalid UserId' },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description:
            'Bad Request - A userId or role list with invalid format. The message on the body of the response will contain further information.',
          headers: {},
        },
        '405': { description: 'Method Not Allowed', headers: {} },
      },
      summary: 'Remove Role from User/appKey',
      tags: ['Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, roleId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/vlm/account',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves information from an account, such as company and sponsor user details, stores, and appTokens.\n\r\n\rThis endpoint only accepts requests from the host list designated for that store. If you want to try this request from this portal, be sure to add it to the list. Learn how to add hosts to the list in [How to manage accounts](https://help.vtex.com/en/tutorial/how-to-manage-accounts--tutorials_6285#).',
      operationId: 'GetAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                accountName: 'apiexamples',
                address: null,
                appKey: { name: null, token: null },
                appKeys: [
                  {
                    appKey: 'vtexappkey-apiexamples-YSTRGZ',
                    appToken: null,
                    createdIn: '2019-12-11T21:06:33',
                    id: '03ccde55547d43b09bbb2e1e6f7d455e',
                    isActive: true,
                    isBlocked: false,
                    label: 'apiexamples',
                  },
                  {
                    appKey: 'vtexappkey-apiexamples-LVQVVA',
                    appToken: null,
                    createdIn: '2021-10-21T20:00:21.308679',
                    id: 'd585d6d94fd5415fb36c574a4c22986f',
                    isActive: true,
                    isBlocked: false,
                    label: 'tadashi-test',
                  },
                ],
                city: null,
                cnpj: null,
                companyName: 'UNISUPER, SOCIEDAD ANONIMA',
                complement: null,
                contact: { email: 'john.doe@vtex.com.br', name: 'John Doe', phone: '+219999999' },
                country: null,
                creationDate: '2019-12-11T17:02:34',
                defaultUrl: null,
                district: null,
                hasLogo: false,
                haveParentAccount: false,
                hosts: [],
                id: '71fe5fdabc4940ad81c226d43b754ba8',
                inactivationDate: null,
                isActive: true,
                isOperating: false,
                licenses: [
                  {
                    expiration: null,
                    id: 24,
                    isPurchased: false,
                    name: 'Carrier',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 10,
                    isPurchased: false,
                    name: 'CRM',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 3,
                        name: 'Master Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 25,
                        name: 'Dynamic Storage',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 30,
                        name: 'Key Store',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 51,
                        name: 'Vtex My Account',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 67,
                        name: 'VTable',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 68,
                        name: 'Zendesk',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 8,
                    isPurchased: false,
                    name: 'E-Commerce Professional',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 3,
                        name: 'Master Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 4,
                        name: 'Request Capture',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 13,
                        name: 'Channels',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 20,
                        name: 'Conversation Tracker',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 25,
                        name: 'Dynamic Storage',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 27,
                        name: 'Portal',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 38,
                        name: 'CMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 50,
                        name: 'Suggestion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 51,
                        name: 'Vtex My Account',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 53,
                        name: 'Network',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 57,
                        name: 'Insights',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 58,
                        name: 'Credit Control',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 61,
                        name: 'WebService',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 67,
                        name: 'VTable',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 69,
                        name: 'Conditions Evaluator',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 70,
                        name: 'GiftCard',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 76,
                        name: 'Search',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 81,
                        name: 'Application Logs Stream',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 83,
                        name: 'Subscriptions',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 84,
                        name: 'CDN Service',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 85,
                        name: 'Dandelion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 88,
                        name: 'Tenant Switcher',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 6,
                    isPurchased: false,
                    name: 'E-Commerce Starter',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 3,
                        name: 'Master Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 4,
                        name: 'Request Capture',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 7,
                        name: 'Buscapé Connect',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 13,
                        name: 'Channels',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 20,
                        name: 'Conversation Tracker',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 25,
                        name: 'Dynamic Storage',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 27,
                        name: 'Portal',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 38,
                        name: 'CMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 50,
                        name: 'Suggestion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 51,
                        name: 'Vtex My Account',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 53,
                        name: 'Network',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 57,
                        name: 'Insights',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 58,
                        name: 'Credit Control',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 61,
                        name: 'WebService',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 67,
                        name: 'VTable',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 68,
                        name: 'Zendesk',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 69,
                        name: 'Conditions Evaluator',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 70,
                        name: 'GiftCard',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 76,
                        name: 'Search',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 81,
                        name: 'Application Logs Stream',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 83,
                        name: 'Subscriptions',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 84,
                        name: 'CDN Service',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 85,
                        name: 'Dandelion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 88,
                        name: 'Tenant Switcher',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 7,
                    isPurchased: true,
                    name: 'E-Commerce Unlimited',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 3,
                        name: 'Master Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 4,
                        name: 'Request Capture',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 7,
                        name: 'Buscapé Connect',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 8,
                        name: 'VTEX Events',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 10,
                        name: 'Shipping Notification',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 13,
                        name: 'Channels',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 15,
                        name: 'VTEX Fulfilment',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 20,
                        name: 'Conversation Tracker',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 22,
                        name: 'VtexID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 25,
                        name: 'Dynamic Storage',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 27,
                        name: 'Portal',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 28,
                        name: 'Dumbo',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 30,
                        name: 'Key Store',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 31,
                        name: 'Dashboard',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 37,
                        name: 'Vtex PAI',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 38,
                        name: 'CMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 39,
                        name: 'Availability',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 41,
                        name: 'Big Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 45,
                        name: 'Healthcheck',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 46,
                        name: 'VTEX Home',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 50,
                        name: 'Suggestion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 51,
                        name: 'Vtex My Account',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 53,
                        name: 'Network',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 57,
                        name: 'Insights',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 58,
                        name: 'Credit Control',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 60,
                        name: 'Extension Store',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 61,
                        name: 'WebService',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 67,
                        name: 'VTable',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 68,
                        name: 'Zendesk',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 69,
                        name: 'Conditions Evaluator',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 70,
                        name: 'GiftCard',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 76,
                        name: 'Search',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 81,
                        name: 'Application Logs Stream',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 83,
                        name: 'Subscriptions',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 84,
                        name: 'CDN Service',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 85,
                        name: 'Dandelion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 88,
                        name: 'Tenant Switcher',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 28,
                    isPurchased: false,
                    name: 'E-Commerce Unlimited No Billing',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 3,
                        name: 'Master Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 4,
                        name: 'Request Capture',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 7,
                        name: 'Buscapé Connect',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 8,
                        name: 'VTEX Events',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 10,
                        name: 'Shipping Notification',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 13,
                        name: 'Channels',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 15,
                        name: 'VTEX Fulfilment',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 20,
                        name: 'Conversation Tracker',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 22,
                        name: 'VtexID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 25,
                        name: 'Dynamic Storage',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 27,
                        name: 'Portal',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 28,
                        name: 'Dumbo',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 30,
                        name: 'Key Store',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 31,
                        name: 'Dashboard',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 37,
                        name: 'Vtex PAI',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 38,
                        name: 'CMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 39,
                        name: 'Availability',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 41,
                        name: 'Big Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 45,
                        name: 'Healthcheck',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 46,
                        name: 'VTEX Home',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 50,
                        name: 'Suggestion',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 51,
                        name: 'Vtex My Account',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 53,
                        name: 'Network',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 57,
                        name: 'Insights',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 58,
                        name: 'Credit Control',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 60,
                        name: 'Extension Store',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 61,
                        name: 'WebService',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 67,
                        name: 'VTable',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 68,
                        name: 'Zendesk',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 69,
                        name: 'Conditions Evaluator',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 70,
                        name: 'GiftCard',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 76,
                        name: 'Search',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 81,
                        name: 'Application Logs Stream',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 83,
                        name: 'Subscriptions',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 84,
                        name: 'CDN Service',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 88,
                        name: 'Tenant Switcher',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 11,
                    isPurchased: false,
                    name: 'Gateway',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 8,
                        name: 'VTEX Events',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 22,
                        name: 'VtexID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 15,
                    isPurchased: false,
                    name: 'Gateway Seller Nao VTEX',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 8,
                        name: 'VTEX Events',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 17,
                        name: 'VTEX DWT',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 18,
                        name: 'Unikey',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 22,
                        name: 'VtexID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 48,
                        name: 'VTEX Bridge',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 29,
                    isPurchased: false,
                    name: 'Indeva',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 30,
                    isPurchased: false,
                    name: 'Marketplace Seller',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 13,
                        name: 'Channels',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 20,
                        name: 'Conversation Tracker',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 46,
                        name: 'VTEX Home',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 86,
                        name: 'CatalogV2',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 23,
                    isPurchased: false,
                    name: 'VTEX Backoffice',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 84,
                        name: 'CDN Service',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 88,
                        name: 'Tenant Switcher',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 90,
                        name: "Payments' Provider Manager",
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 26,
                    isPurchased: false,
                    name: 'VTEX Bank',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 82,
                        name: 'Banking Service',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 22,
                    isPurchased: false,
                    name: 'VTEX Billing',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 27,
                    isPurchased: false,
                    name: 'VTEX Partner',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 88,
                        name: 'Tenant Switcher',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 25,
                    isPurchased: false,
                    name: 'VTEX Payment',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 72,
                        name: 'VTEX Payment',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 19,
                    isPurchased: false,
                    name: 'WhiteLabel',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 3,
                        name: 'Master Data',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 25,
                        name: 'Dynamic Storage',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 27,
                        name: 'Portal',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 39,
                        name: 'Availability',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 57,
                        name: 'Insights',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 67,
                        name: 'VTable',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 68,
                        name: 'Zendesk',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 76,
                        name: 'Search',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 81,
                        name: 'Application Logs Stream',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 21,
                    isPurchased: false,
                    name: 'Whitelabel Instore',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 14,
                        name: 'Log',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 73,
                        name: 'Seller Register',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 75,
                        name: 'Time Series',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 31,
                    isPurchased: false,
                    name: 'Marketplace Seller Whitelabel',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 2,
                        name: 'Catalog',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 5,
                        name: 'Checkout',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 6,
                        name: 'PCI Gateway',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 9,
                        name: 'Logistics',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 16,
                        name: 'Rates and Benefits',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 19,
                        name: 'OMS',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 20,
                        name: 'Conversation Tracker',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 23,
                        name: 'Message Center',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 43,
                        name: 'Billing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 46,
                        name: 'VTEX Home',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 65,
                        name: 'Pricing',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 66,
                        name: 'VTEX IO',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 74,
                        name: 'Order Authorization',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 86,
                        name: 'CatalogV2',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 89,
                        name: 'Promotions Policy Engine',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                  {
                    expiration: null,
                    id: 33,
                    isPurchased: false,
                    name: 'Buyer Organization',
                    products: [
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 1,
                        name: 'License Manager',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 55,
                        name: 'Audit',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 64,
                        name: 'Vtex ID',
                      },
                      {
                        domains: [],
                        endpoints: { consoleUrl: null, webApiUrl: null },
                        id: 91,
                        name: 'Releases',
                      },
                    ],
                  },
                ],
                logo: null,
                lv: null,
                name: 'UNISUPER, SOCIEDAD ANONIMA',
                number: null,
                operationDate: null,
                parentAccountId: null,
                parentAccountName: null,
                postalCode: null,
                sites: [
                  {
                    LV: null,
                    aliases: [],
                    domains: null,
                    hosts: [],
                    id: 23117,
                    logo: null,
                    monetaryUnitId: 1,
                    name: 'apiexamples',
                    tradingName: 'UNISUPER, SOCIEDAD ANONIMA',
                  },
                ],
                sponsor: { email: 'john.doe@vtex.com.br', name: 'John Doe', phone: '+219999999' },
                state: null,
                telephone: '+219999999',
                tradingName: 'UNISUPER, SOCIEDAD ANONIMA',
              },
              schema: resolver(Schema.toStandardSchemaV1(AccountResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Get information about account',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/vlm/account/stores',
    describeRoute({
      deprecated: false,
      description: 'Gets the stores and respective hosts of the account',
      operationId: 'GetByAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  hosts: ['loja.ambientecrm.com.br', 'www.ambientecrm.com.br'],
                  id: 1213,
                  name: 'ambientecrm',
                },
                {
                  hosts: ['loja.blackbox.com.br', 'www.blackbox.com.br'],
                  id: 213,
                  name: 'ambienteqa',
                },
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(StoreItemsSchema).annotate({
                    description: 'Array of store objects',
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Get Stores',
      tags: ['Store'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/vlm/appkeys',
    describeRoute({
      deprecated: false,
      description: 'Gets all application keys from an account.',
      operationId: 'Getappkeysfromaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  appKey: 'vtexappkey-myaccount-ORYNWX',
                  createdIn: '2018-07-04T14:09:08.2718405Z',
                  id: 'a2555e95-9db8-48be-94f8-2a28577c0b4a',
                  isActive: true,
                  label: 'my new appkey',
                },
                {
                  appKey: 'vtexappkey-myaccount-ORKPDC',
                  createdIn: '2018-07-04T14:09:08.2718405Z',
                  id: 'a2555e95-9db8-48be-94f8-2a28577c0b4a',
                  isActive: true,
                  label: 'my other appkey',
                },
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(GetappkeysfromaccountSchema).annotate({
                    description: 'Array of AppKeys object',
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Get appKeys from account',
      tags: ['App Keys'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/vlm/appkeys',
    describeRoute({
      deprecated: false,
      description: 'Creates a new pair of `appKey` and `appToken`.',
      operationId: 'Createnewappkey',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                appKey: 'vtexappkey-myaccount-ORYNWX',
                appToken:
                  'WNVUJKYFKJFLTPXHQGAZDHPBHSDQVJJWSFZUBOGCKPEXAIFHTPANKJTOXUKRIIJAAJSOPCFBAXOODRABMUXFJVLJLKWGEOUCFDXRPRRQKYNNUFLGTIEOKERFXJCFFYXL',
                createdIn: '2018-07-04T14:09:08.2718405Z',
                id: 'a2555e95-9db8-48be-94f8-2a28577c0b4a',
                isActive: true,
                label: 'my new appkey',
              },
              schema: resolver(Schema.toStandardSchemaV1(CreatenewappkeyResponseSchema)),
            },
          },
          description: 'Success',
          headers: {},
        },
      },
      summary: 'Create new appkey',
      tags: ['App Keys'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatenewappkeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/vlm/appkeys/:id',
    describeRoute({
      deprecated: false,
      description: 'Activates or deactivates an `appKey` by its ID.',
      operationId: 'Updateappkey',
      responses: {
        '200': { description: 'Success', headers: {} },
        '400': {
          content: {
            'application/json': {
              example: {
                Details: null,
                HttpStatusCode: 400,
                Message: 'Token not exists for this account',
                VLMErrorCode: 17,
              },
              schema: resolver(Schema.toStandardSchemaV1(VLMErrorSchema)),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Update appkey',
      tags: ['App Keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateappkeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
