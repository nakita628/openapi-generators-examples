import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  LicenseSchema,
  OrganisationSchema,
  PartyRoleSchema,
  FailedPreconditionResponse,
  InvalidArgumentResponse,
  NotFoundResponse,
  UnauthenticatedResponse,
} from '../components'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    describeRoute({
      description: 'Retrieve a list of organisations\n',
      responses: {
        '200': {
          description: 'A list of organisations was retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganisationSchema))),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of organisations',
      tags: ['Organisations'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registeredIdentifier: Schema.optionalKey(Schema.String),
          identifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations',
    describeRoute({
      description: 'Create an organisation\n',
      responses: {
        '201': {
          description: 'Organisation was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganisationSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create an organisation',
      tags: ['Organisations'],
    }),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OrganisationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId',
    describeRoute({
      description: 'Retrieve an organisation with the specified identifier\n',
      responses: {
        '200': {
          description: 'Individual was retrieved successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganisationSchema)) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an organisation',
      tags: ['Organisations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId',
    describeRoute({
      description: 'Update an organisation\n',
      responses: {
        '200': {
          description: 'Organisation was updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganisationSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update an organisation',
      tags: ['Organisations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OrganisationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId',
    describeRoute({
      description: 'Delete an organisation with the specified identifier\n',
      responses: {
        '204': { description: 'Organisation was deleted' },
        '400': FailedPreconditionResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete an organisation',
      tags: ['Organisations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses',
    describeRoute({
      responses: {
        '200': {
          description: 'Addresses were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AddressSchema))),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of addresses',
      tags: ['Organisations Addresses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/addresses',
    describeRoute({
      description: 'Create an address\n',
      responses: {
        '201': {
          description: 'Address was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddressSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create an address',
      tags: ['Organisations Addresses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/addresses/:addressId',
    describeRoute({
      description: 'Retrieve an address\n',
      responses: {
        '200': {
          description: 'Address was retrieved successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddressSchema)) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an address',
      tags: ['Organisations Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/addresses/:addressId',
    describeRoute({
      description: 'Update an address\n',
      responses: {
        '200': {
          description: 'Address was updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddressSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update an address',
      tags: ['Organisations Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/addresses/:addressId',
    describeRoute({
      description: 'Delete an address\n',
      responses: {
        '204': { description: 'Address was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete an address',
      tags: ['Organisations Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names',
    describeRoute({
      responses: {
        '200': {
          description: 'Business Names were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BusinessNameSchema))),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of business names',
      tags: ['Organisations Business Names'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/business-names',
    describeRoute({
      description: 'Create a business name\n',
      responses: {
        '201': {
          description: 'Business Name was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BusinessNameSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create a business name',
      tags: ['Organisations Business Names'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BusinessNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/business-names/:productId',
    describeRoute({
      description: 'Retrieve a business name\n',
      responses: {
        '200': {
          description: 'Business Name was retrieved successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BusinessNameSchema)) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a business name',
      tags: ['Organisations Business Names'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/business-names/:productId',
    describeRoute({
      description: 'Update a business name\n',
      responses: {
        '200': {
          description: 'Address was updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BusinessNameSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a business name',
      tags: ['Organisations Business Names'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BusinessNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/business-names/:productId',
    describeRoute({
      description: 'Delete a business name\n',
      responses: {
        '204': { description: 'Address was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a business name',
      tags: ['Organisations Business Names'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses',
    describeRoute({
      responses: {
        '200': {
          description: 'Electronic addresses were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ElectronicAddressSchema))),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of electronic addresses',
      tags: ['Organisations Electronic Addresses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/electronic-addresses',
    describeRoute({
      description: 'Create an electronic address\n',
      responses: {
        '201': {
          description: 'Electronic Address was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectronicAddressSchema)),
            },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create an electronic address',
      tags: ['Organisations Electronic Addresses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ElectronicAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/electronic-addresses/:addressId',
    describeRoute({
      description: 'Retrieve an electronic address\n',
      responses: {
        '200': {
          description: 'Electronic address was retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectronicAddressSchema)),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an electronic address',
      tags: ['Organisations Electronic Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/electronic-addresses/:addressId',
    describeRoute({
      description: 'Update an electronic address\n',
      responses: {
        '200': {
          description: 'Electronic Address was updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectronicAddressSchema)),
            },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update an electronic address',
      tags: ['Organisations Electronic Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ElectronicAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/electronic-addresses/:addressId',
    describeRoute({
      description: 'Delete an electronic address\n',
      responses: {
        '204': { description: 'Electronic Address was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete an electronic address',
      tags: ['Organisations Electronic Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses',
    describeRoute({
      responses: {
        '200': {
          description: 'Licenses were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LicenseSchema))),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of licenses',
      tags: ['Organisations Licenses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/licenses',
    describeRoute({
      description: 'Create a license\n',
      responses: {
        '201': {
          description: 'License was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LicenseSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create a license',
      tags: ['Organisations Licenses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LicenseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/licenses/:productId',
    describeRoute({
      description: 'Retrieve a license\n',
      responses: {
        '200': {
          description: 'License was retrieved successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LicenseSchema)) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a license',
      tags: ['Organisations Licenses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/licenses/:productId',
    describeRoute({
      description: 'Update a license\n',
      responses: {
        '200': {
          description: 'License was updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LicenseSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a license',
      tags: ['Organisations Licenses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LicenseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/licenses/:productId',
    describeRoute({
      description: 'Delete a license\n',
      responses: {
        '204': { description: 'License was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a license',
      tags: ['Organisations Licenses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles',
    describeRoute({
      responses: {
        '200': {
          description: 'Roles were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PartyRoleSchema))),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of roles',
      tags: ['Organisations Roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:partyId/roles',
    describeRoute({
      description: 'Create a role\n',
      responses: {
        '201': {
          description: 'Role was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartyRoleSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create a role',
      tags: ['Organisations Roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PartyRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:partyId/roles/:roleId',
    describeRoute({
      description: 'Retrieve a role\n',
      responses: {
        '200': {
          description: 'Role was retrieved successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartyRoleSchema)) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a role',
      tags: ['Organisations Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:partyId/roles/:roleId',
    describeRoute({
      description: 'Update a role\n',
      responses: {
        '200': {
          description: 'Role was updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartyRoleSchema)) },
          },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a role',
      tags: ['Organisations Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PartyRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:partyId/roles/:roleId',
    describeRoute({
      description: 'Delete a role\n',
      responses: {
        '204': { description: 'Role was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a role',
      tags: ['Organisations Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
