import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddressTypeSchema,
  BusinessNameLifecycleStateSchema,
  ElectronicAddressTypeSchema,
  GenderSchema,
  LegalEntityTypeSchema,
  LicenseLifecycleStateSchema,
  LicenseTypeSchema,
  NameDirectionSchema,
  NamePrefixSchema,
  NameTypeSchema,
  RegisteredIdentifierTypeSchema,
  RoleSchema,
  NotFoundResponse,
  UnauthenticatedResponse,
} from '../components'

export const classificationsHandler = new Hono()
  .get(
    '/classifications/address-types',
    describeRoute({
      responses: {
        '200': {
          description: 'Address types were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(type(AddressTypeSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of address types',
      tags: ['Address Types'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/business-name-lifecycle-states',
    describeRoute({
      responses: {
        '200': {
          description: 'Business name lifecycle states were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(type(BusinessNameLifecycleStateSchema).array()),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of business name lifecycle states',
      tags: ['Business Name Lifecycle States'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/electronic-address-types',
    describeRoute({
      responses: {
        '200': {
          description: 'Electronic address types were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(type(ElectronicAddressTypeSchema).array()) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of electronic address types',
      tags: ['Electronic Address Types'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/genders',
    describeRoute({
      responses: {
        '200': {
          description: 'Genders were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(type(GenderSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of genders',
      tags: ['Genders'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/legal-entity-types',
    describeRoute({
      responses: {
        '200': {
          description: 'Legal entity types were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(type(LegalEntityTypeSchema).array()) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of legal entity types',
      tags: ['Legal Entity Types'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-lifecycle-states',
    describeRoute({
      responses: {
        '200': {
          description: 'License lifecycle states were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(type(LicenseLifecycleStateSchema).array()) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of license lifecycle states',
      tags: ['License Lifecycle States'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/license-types',
    describeRoute({
      responses: {
        '200': {
          description: 'License types were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(type(LicenseTypeSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of license types',
      tags: ['License Types'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-directions',
    describeRoute({
      responses: {
        '200': {
          description: 'Name directions were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(type(NameDirectionSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of name directions',
      tags: ['Name Directions'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-prefixes',
    describeRoute({
      responses: {
        '200': {
          description: 'Name prefixes were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(type(NamePrefixSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of name prefixes',
      tags: ['Name Prefixes'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/name-types',
    describeRoute({
      responses: {
        '200': {
          description: 'Name types were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: { 'application/json': { schema: resolver(type(NameTypeSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of name types',
      tags: ['Name Types'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/registered-identifier-types',
    describeRoute({
      responses: {
        '200': {
          description: 'Registered identifier types were retrieved successfully',
          headers: {
            Link: {
              description:
                'Information about pagination is provided in the [Link](https://tools.ietf.org/html/rfc5988#page-6) header.\nFor example:\n\n    Link: <https://api.abr.ato.gov.au/individuals?page=2>; rel="next",\n          <https://api.abr.ato.gov.au/individuals?page=34>; rel="last"\n\n`rel="next"` states that the next page is `page=2`. This makes sense, since by default, all paginated queries start at page `1`. `rel="last"` provides some more information, stating that the last page of results is on `page 34`. Accordingly, we have 33 more pages of information that we can consume.\n',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(type(RegisteredIdentifierTypeSchema).array()) },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of registered identifier types',
      tags: ['Registered Identifier Types'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifications/roles',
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
          content: { 'application/json': { schema: resolver(type(RoleSchema).array()) } },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of roles',
      tags: ['Roles'],
    }),
    validator('header', type({ apikey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
