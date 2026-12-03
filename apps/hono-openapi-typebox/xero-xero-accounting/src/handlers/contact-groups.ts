import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ContactsSchema, ContactGroupsSchema, ErrorSchema, _400ErrorResponse } from '../components'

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

export const contactGroupsHandler = new Hono()
  .get(
    '/ContactGroups',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactGroups',
      summary: 'Retrieves the contact Id and name of each contact group',
      responses: {
        '200': {
          description: 'Success - return response of type Contact Groups array of Contact Group',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactGroupsSchema)),
              example: {
                Id: 'b825df86-1a72-49c9-97dd-36afc7d04bd5',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551746015603)/',
                ContactGroups: [
                  {
                    ContactGroupID: 'd7a86b80-8dac-4d89-a334-9dcf5753676c',
                    Name: 'Suppliers',
                    Status: 'ACTIVE',
                    Contacts: [],
                    HasValidationErrors: false,
                  },
                  {
                    ContactGroupID: 'ab089fd4-012f-4043-a6e4-e7be01e87e50',
                    Name: 'Old Group84262',
                    Status: 'ACTIVE',
                    Contacts: [],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'createContactGroup',
      summary: 'Creates a contact group',
      responses: {
        '200': {
          description:
            'Success - return response of type Contact Groups array of newly created Contact Group',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactGroupsSchema)),
              example: {
                Id: '5afe53f9-2271-45b8-9767-88d023b71d34',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551745740920)/',
                ContactGroups: [
                  {
                    ContactGroupID: 'd7a86b80-8dac-4d89-a334-9dcf5753676c',
                    Name: 'Suppliers',
                    Status: 'ACTIVE',
                    Contacts: [],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    ContactGroupID: '00000000-0000-0000-0000-000000000000',
                    Name: 'Suppliers',
                    Contacts: [],
                    HasValidationErrors: true,
                    ValidationErrors: [
                      { Message: 'You’ve reached the limit of 100 contact groups.' },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactGroupsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ContactGroups/:ContactGroupID',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactGroup',
      summary: 'Retrieves a specific contact group by using a unique contact group Id',
      responses: {
        '200': {
          description:
            'Success - return response of type Contact Groups array with a specific Contact Group',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactGroupsSchema)),
              example: {
                Id: '079c14f6-2c2d-464e-a2c7-0edf7e465723',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551746772976)/',
                ContactGroups: [
                  {
                    ContactGroupID: '17b44ed7-4389-4162-91cb-3dd5766e4e22',
                    Name: 'Oasis',
                    Status: 'ACTIVE',
                    Contacts: [
                      {
                        ContactID: '4e1753b9-018a-4775-b6aa-1bc7871cfee3',
                        Name: 'Noel Gallagher',
                        Addresses: [],
                        Phones: [],
                        ContactGroups: [],
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      {
                        ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                        Name: 'Liam Gallagher',
                        Addresses: [],
                        Phones: [],
                        ContactGroups: [],
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                    ],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ContactGroupID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ContactGroups/:ContactGroupID',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'updateContactGroup',
      summary: 'Updates a specific contact group',
      responses: {
        '200': {
          description:
            'Success - return response of type Contact Groups array of updated Contact Group',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactGroupsSchema)),
              example: {
                Id: 'b1ba6cdb-1637-4209-bb92-bd0c593f3243',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551746288544)/',
                ContactGroups: [
                  {
                    ContactGroupID: '13f47537-7c1d-4e62-966e-617d76558fc5',
                    Name: 'Supplier Vendor',
                    Status: 'ACTIVE',
                    Contacts: [],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ContactGroupID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactGroupsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups/:ContactGroupID/Contacts',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'createContactGroupContacts',
      summary: 'Creates contacts to a specific contact group',
      responses: {
        '200': {
          description: 'Success - return response of type Contacts array of added Contacts',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: '99db8024-6895-45c8-a1b5-54805aa8689c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551747495785)/',
                Contacts: [
                  {
                    ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                    Addresses: [],
                    Phones: [],
                    ContactGroups: [],
                    ContactPersons: [],
                    HasValidationErrors: false,
                    ValidationErrors: [],
                  },
                  {
                    ContactID: '4e1753b9-018a-4775-b6aa-1bc7871cfee3',
                    Addresses: [],
                    Phones: [],
                    ContactGroups: [],
                    ContactPersons: [],
                    HasValidationErrors: false,
                    ValidationErrors: [],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ContactGroupID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'deleteContactGroupContacts',
      summary: 'Deletes all contacts from a specific contact group',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ContactGroupID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts/:ContactID',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'deleteContactGroupContact',
      summary: 'Deletes a specific contact from a contact group using a unique contact Id',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ContactGroupID: Type.String({ format: 'uuid' }),
          ContactID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
