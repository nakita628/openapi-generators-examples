import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNameSchema,
  ResourceIDSchema,
  BadRequestResponse,
  BusyResponse,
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

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    describeRoute({
      description:
        'Loads or replaces a Conjur policy document.\n\n**Any policy data which already exists on the server but is not\nexplicitly specified in the new policy file will be deleted!**.\n',
      operationId: 'replacePolicy',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      created_roles: Type.Optional(Type.Object({})),
                      version: Type.Optional(Type.Number()),
                    },
                    {
                      examples: [
                        {
                          created_roles: {
                            'myorg:host:database/db-host': {
                              api_key: '309yzpa1n5kp932waxw6d37x4hew2x8ve8w11m8xn92acfy672m929en',
                              id: 'myorg:host:database/db-host',
                            },
                          },
                          version: 1,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Decsribes new data created by a successful policy load',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '409': BusyResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Loads or replaces a Conjur policy document.',
      tags: ['policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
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
  .post(
    '/policies/:account/policy/:identifier',
    describeRoute({
      description:
        'Adds data to the existing Conjur policy. Deletions are not allowed.\nAny policy objects that exist on the server but are omitted from the\npolicy file will not be deleted and any explicit deletions in the policy file will result in an error.\n\n##### Permissions required\n\n`create` privilege on the policy."\n',
      operationId: 'loadPolicy',
      responses: {
        '201': { $ref: '#/paths/~1policies~1{account}~1policy~1{identifier}/put/responses/201' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '409': BusyResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Adds data to the existing Conjur policy.',
      tags: ['policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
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
  .patch(
    '/policies/:account/policy/:identifier',
    describeRoute({
      description:
        'Modifies an existing Conjur policy. Data may be explicitly deleted using\nthe `!delete`, `!revoke`, and `!deny` statements. Unlike `replace` mode,\nno data is ever implicitly deleted.\n\n##### Permissions required\n',
      operationId: 'updatePolicy',
      responses: {
        '201': { $ref: '#/paths/~1policies~1{account}~1policy~1{identifier}/put/responses/201' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '409': BusyResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Modifies an existing Conjur policy.',
      tags: ['policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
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
