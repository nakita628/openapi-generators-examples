import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmailListCollectionResponseSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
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

export const emailListsHandler = new Hono()
  .get(
    '/email-lists',
    describeRoute({
      description: 'List all email groups for authenticated user',
      operationId: 'getEmailLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      created: '2020-07-30T10:09:05-07:00',
                      emails: ['exavault@example.com', 'exavault+1@example.com'],
                      modified: '2020-07-30T10:09:05-07:00',
                      name: 'ExaVault Test',
                    },
                    id: 27,
                    relationships: { ownerUser: { data: { id: 124437, type: 'user' } } },
                    type: 'emailList',
                  },
                ],
                included: [
                  {
                    attributes: {
                      accessTimestamp: '0000-00-00T00:00:00+00:00',
                      accountName: 'example-acct',
                      created: '2020-09-02T18:54:14-07:00',
                      email: 'example@exavault-example.com',
                      expiration: '2021-12-31 11:59:59',
                      firstLogin: null,
                      homeDir: '/',
                      modified: '2020-09-02T18:54:14-07:00',
                      nickname: 'example-user',
                      onboarding: false,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'admin',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'example-user',
                    },
                    id: 124437,
                    type: 'user',
                  },
                ],
                responseStatus: 200,
                returnedResults: 1,
                totalResults: 1,
              },
              schema: resolver(toStandardSchemaV1(EmailListCollectionResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get all email groups',
      tags: ['Email Lists'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-lists',
    describeRoute({
      description:
        'Create a new email list. Among other things, email lists can be used to send files or share folders with a group of email addresses at once.',
      operationId: 'addEmailList',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created: '2020-07-30T10:09:05-07:00',
                    emails: ['exavault@example.com', 'exavault+1@example.com'],
                    modified: '2020-07-30T10:09:05-07:00',
                    name: 'ExaVault Test',
                  },
                  id: 27,
                  relationships: { ownerUser: { data: { id: 124437, type: 'user' } } },
                  type: 'emailList',
                },
                included: [],
                responseStatus: 201,
              },
              schema: resolver(toStandardSchemaV1(EmailListResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Create new email list',
      tags: ['Email Lists'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          emails: Type.Array(Type.String(), {
            description: 'Array of email addresses to include in the email list. ',
            examples: [['johns@example.com', 'jdoe@example.com']],
          }),
          name: Type.String({
            description: 'Name of the email list. ',
            examples: ['My friends list'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-lists/:id',
    describeRoute({
      description:
        "Retrieve all the details of a specific email list including it's name, when it was created and all the email addresses that belong to the group.",
      operationId: 'getEmailListById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created: '2019-09-02T18:58:07-07:00',
                    emails: ['test1@example.com', 'test2@example.com'],
                    name: 'My Test List',
                  },
                  id: 29,
                  relationships: { ownerUser: { data: { id: 125391, type: 'user' } } },
                  type: 'emailList',
                },
                included: [
                  {
                    attributes: {
                      accessTimestamp: '0000-00-00T00:00:00+00:00',
                      accountName: 'example-acct',
                      created: '2020-09-02T18:54:14-07:00',
                      email: 'admin@exavault-example.com',
                      expiration: null,
                      firstLogin: null,
                      homeDir: '/',
                      modified: '2020-09-02T18:54:14-07:00',
                      nickname: 'example-admin',
                      onboarding: false,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'admin',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'example-admin',
                    },
                    id: 125391,
                    type: 'user',
                  },
                ],
                responseStatus: 200,
              },
              schema: resolver(toStandardSchemaV1(EmailListResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get individual email group',
      tags: ['Email Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email-lists/:id',
    describeRoute({
      description:
        'Permanently delete an email group. This action is not reversible. We recommend making a user confirm this action before sending the API call. ',
      operationId: 'deleteEmailListById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 200 },
              schema: resolver(toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Delete an email group with given id',
      tags: ['Email Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email-lists/:id',
    describeRoute({
      description:
        'Add or remove emails from an email list that can be used to send and share files with groups. \n\n**Notes**\n\n*This call will **replace** your current email list in its entirety.* If you want to keep any existing emails on the list, be sure to submit the call with any current emails you want to keep on the list.  ',
      operationId: 'updateEmailListById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    created: '2020-09-03T11:10:55-07:00',
                    emails: ['test@example.com', 'test+1@example.com', 'newaddress@example.com'],
                    modified: '2020-09-03T11:36:05-07:00',
                    name: 'Renamed Test Email List',
                  },
                  id: 33,
                  relationships: { ownerUser: { data: { id: 125391, type: 'user' } } },
                  type: 'emailList',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(toStandardSchemaV1(EmailListResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Update an email group',
      tags: ['Email Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          emails: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Email addresses that replace existing list.',
              examples: [['yuk@example.com', 'jdoe@example.com']],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Name of the email list.', examples: ['My friends list'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
