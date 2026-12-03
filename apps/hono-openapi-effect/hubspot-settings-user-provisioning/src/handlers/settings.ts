import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponsePublicPermissionSetNoPagingSchema,
  CollectionResponsePublicSeatNoPagingSchema,
  CollectionResponsePublicTeamNoPagingSchema,
  CollectionResponsePublicUserForwardPagingSchema,
  PublicUserSchema,
  PublicUserUpdateSchema,
  UserProvisionRequestSchema,
  ErrorResponse,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieves users',
      description:
        'Retrieve a paginated list of users in your HubSpot account. This endpoint allows you to specify the maximum number of results per page and to use a paging cursor for navigating through the list of users.',
      operationId: 'get-/settings/users/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponsePublicUserForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.users.read'] }, { oauth2: ['settings.users.read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/users/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a user',
      description:
        'Create a new user in your HubSpot account using the specified details. This endpoint requires a JSON request body with user information such as email, first name, last name, role, and seats. A welcome email can be optionally sent to the new user. ',
      operationId: 'post-/settings/users/2026-09',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicUserSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.users.write'] }, { oauth2: ['settings.users.write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UserProvisionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/users/2026-09/roles',
    describeRoute({
      tags: ['Roles'],
      summary: 'Retrieves the roles on an account',
      description:
        'Retrieve a list of user roles available in your HubSpot account. This endpoint provides information about the different permission sets that can be assigned to users, which is useful for managing user access and permissions within the account.',
      operationId: 'get-/settings/users/2026-09/roles',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponsePublicPermissionSetNoPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.users.read'] }, { oauth2: ['settings.users.read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/users/2026-09/seats',
    describeRoute({
      tags: ['Seats'],
      summary: 'Retrieves the seats on this account',
      description:
        'Retrieve the list of seats available in the account. This endpoint provides details about each seat, including its name, description, and the number of remaining seats. It is useful for managing and reviewing seat allocations within your organization.',
      operationId: 'get-/settings/users/2026-09/seats',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponsePublicSeatNoPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.billing.write'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/users/2026-09/teams',
    describeRoute({
      tags: ['Teams'],
      summary: "See details about this account's teams",
      description: 'View teams for this account',
      operationId: 'get-/settings/users/2026-09/teams',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponsePublicTeamNoPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['settings.users.teams.read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/users/2026-09/:userId',
    describeRoute({
      tags: ['Users'],
      summary: 'Retrieves a user',
      description:
        "Retrieves a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
      operationId: 'get-/settings/users/2026-09/{userId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicUserSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.users.read'] }, { oauth2: ['settings.users.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/users/2026-09/:userId',
    describeRoute({
      tags: ['Users'],
      summary: 'Modifies a user',
      description:
        "Modifies a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
      operationId: 'put-/settings/users/2026-09/{userId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicUserSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.users.write'] }, { oauth2: ['settings.users.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicUserUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/users/2026-09/:userId',
    describeRoute({
      tags: ['Users'],
      summary: 'Removes a user',
      description:
        "Removes a user identified by `userId`. `userId` refers to the user's ID by default, or optionally email as specified by the `IdProperty` query param.",
      operationId: 'delete-/settings/users/2026-09/{userId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.users.write'] }, { oauth2: ['settings.users.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
