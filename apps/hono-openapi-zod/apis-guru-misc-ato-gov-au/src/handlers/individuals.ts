import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  IndividualSchema,
  LicenseSchema,
  PartyRoleSchema,
  FailedPreconditionResponse,
  InvalidArgumentResponse,
  NotFoundResponse,
  UnauthenticatedResponse,
} from '../components'

export const individualsHandler = new Hono()
  .get(
    '/individuals',
    describeRoute({
      description: 'Retrieve a list of individuals\n',
      responses: {
        '200': {
          description: 'A list of individuals was retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(z.array(IndividualSchema)) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of individuals',
      tags: ['Individuals'],
    }),
    validator(
      'query',
      z.object({
        dateOfBirth: z.string().exactOptional(),
        placeOfBirth: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals',
    describeRoute({
      description: 'Create an individual\n',
      responses: {
        '201': {
          description: 'Individual was created',
          headers: {
            Location: {
              description:
                'A [Location](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.30) header pointing to the location of the new resource.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(IndividualSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create an individual',
      tags: ['Individuals'],
    }),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId',
    describeRoute({
      description: 'Retrieve an individual with the specified identifier\n',
      responses: {
        '200': {
          description: 'Individual was retrieved successfully',
          content: { 'application/json': { schema: resolver(IndividualSchema) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an individual',
      tags: ['Individuals'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId',
    describeRoute({
      description: 'Update an individual\n',
      responses: {
        '200': {
          description: 'Individual was updated',
          content: { 'application/json': { schema: resolver(IndividualSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update an individual',
      tags: ['Individuals'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', IndividualSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId',
    describeRoute({
      description: 'Delete an individual with the specified identifier\n',
      responses: {
        '204': { description: 'Individual was deleted' },
        '400': FailedPreconditionResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete an individual',
      tags: ['Individuals'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses',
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
          content: { 'application/json': { schema: resolver(z.array(AddressSchema)) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of addresses',
      tags: ['Individuals Addresses'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/addresses',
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
          content: { 'application/json': { schema: resolver(AddressSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create an address',
      tags: ['Individuals Addresses'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/addresses/:addressId',
    describeRoute({
      description: 'Retrieve an address\n',
      responses: {
        '200': {
          description: 'Address was retrieved successfully',
          content: { 'application/json': { schema: resolver(AddressSchema) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an address',
      tags: ['Individuals Addresses'],
    }),
    validator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/addresses/:addressId',
    describeRoute({
      description: 'Update an address\n',
      responses: {
        '200': {
          description: 'Address was updated',
          content: { 'application/json': { schema: resolver(AddressSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update an address',
      tags: ['Individuals Addresses'],
    }),
    validator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/addresses/:addressId',
    describeRoute({
      description: 'Delete an address\n',
      responses: {
        '204': { description: 'Address was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete an address',
      tags: ['Individuals Addresses'],
    }),
    validator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names',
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
          content: { 'application/json': { schema: resolver(z.array(BusinessNameSchema)) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of business names',
      tags: ['Individuals Business Names'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/business-names',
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
          content: { 'application/json': { schema: resolver(BusinessNameSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create a business name',
      tags: ['Individuals Business Names'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/business-names/:productId',
    describeRoute({
      description: 'Retrieve a business name\n',
      responses: {
        '200': {
          description: 'Business Name was retrieved successfully',
          content: { 'application/json': { schema: resolver(BusinessNameSchema) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a business name',
      tags: ['Individuals Business Names'],
    }),
    validator('param', z.object({ partyId: z.string(), productId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/business-names/:productId',
    describeRoute({
      description: 'Update a business name\n',
      responses: {
        '200': {
          description: 'Address was updated',
          content: { 'application/json': { schema: resolver(BusinessNameSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a business name',
      tags: ['Individuals Business Names'],
    }),
    validator('param', z.object({ partyId: z.string(), productId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', BusinessNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/business-names/:productId',
    describeRoute({
      description: 'Delete a business name\n',
      responses: {
        '204': { description: 'Address was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a business name',
      tags: ['Individuals Business Names'],
    }),
    validator('param', z.object({ partyId: z.string(), productId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses',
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
          content: { 'application/json': { schema: resolver(z.array(ElectronicAddressSchema)) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of electronic addresses',
      tags: ['Individuals Electronic Addresses'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/electronic-addresses',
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
          content: { 'application/json': { schema: resolver(ElectronicAddressSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create an electronic address',
      tags: ['Individuals Electronic Addresses'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/electronic-addresses/:addressId',
    describeRoute({
      description: 'Retrieve an electronic address\n',
      responses: {
        '200': {
          description: 'Electronic Address was retrieved successfully',
          content: { 'application/json': { schema: resolver(ElectronicAddressSchema) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an electronic address',
      tags: ['Individuals Electronic Addresses'],
    }),
    validator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/electronic-addresses/:addressId',
    describeRoute({
      description: 'Update an electronic address\n',
      responses: {
        '200': {
          description: 'Electronic Address was updated',
          content: { 'application/json': { schema: resolver(ElectronicAddressSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update an electronic address',
      tags: ['Individuals Electronic Addresses'],
    }),
    validator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', ElectronicAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/electronic-addresses/:addressId',
    describeRoute({
      description: 'Delete an electronic address\n',
      responses: {
        '204': { description: 'Electronic Address was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete an electronic address',
      tags: ['Individuals Electronic Addresses'],
    }),
    validator('param', z.object({ partyId: z.string(), addressId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses',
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
          content: { 'application/json': { schema: resolver(z.array(LicenseSchema)) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of licenses',
      tags: ['Individuals Licenses'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/licenses',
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
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create a license',
      tags: ['Individuals Licenses'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/licenses/:productId',
    describeRoute({
      description: 'Retrieve a license\n',
      responses: {
        '200': {
          description: 'License was retrieved successfully',
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a license',
      tags: ['Individuals Licenses'],
    }),
    validator('param', z.object({ partyId: z.string(), productId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/licenses/:productId',
    describeRoute({
      description: 'Update a license\n',
      responses: {
        '200': {
          description: 'License was updated',
          content: { 'application/json': { schema: resolver(LicenseSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a license',
      tags: ['Individuals Licenses'],
    }),
    validator('param', z.object({ partyId: z.string(), productId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', LicenseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/licenses/:productId',
    describeRoute({
      description: 'Delete a license\n',
      responses: {
        '204': { description: 'License was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a license',
      tags: ['Individuals Licenses'],
    }),
    validator('param', z.object({ partyId: z.string(), productId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles',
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
          content: { 'application/json': { schema: resolver(z.array(PartyRoleSchema)) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of roles',
      tags: ['Individuals Roles'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/individuals/:partyId/roles',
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
          content: { 'application/json': { schema: resolver(PartyRoleSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
      },
      summary: 'Create a role',
      tags: ['Individuals Roles'],
    }),
    validator('param', z.object({ partyId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/individuals/:partyId/roles/:roleId',
    describeRoute({
      description: 'Retrieve a role\n',
      responses: {
        '200': {
          description: 'Role was retrieved successfully',
          content: { 'application/json': { schema: resolver(PartyRoleSchema) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a role',
      tags: ['Individuals Roles'],
    }),
    validator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/individuals/:partyId/roles/:roleId',
    describeRoute({
      description: 'Update a role\n',
      responses: {
        '200': {
          description: 'Role was updated',
          content: { 'application/json': { schema: resolver(PartyRoleSchema) } },
        },
        '400': InvalidArgumentResponse,
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a role',
      tags: ['Individuals Roles'],
    }),
    validator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    validator('json', PartyRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/individuals/:partyId/roles/:roleId',
    describeRoute({
      description: 'Delete a role\n',
      responses: {
        '204': { description: 'Role was deleted' },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a role',
      tags: ['Individuals Roles'],
    }),
    validator('param', z.object({ partyId: z.string(), roleId: z.string() })),
    validator('header', z.object({ apikey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
