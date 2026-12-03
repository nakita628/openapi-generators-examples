import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(AddressTypeSchema, {
                    examples: [
                      [
                        {
                          description:
                            'The address at which an individual or organisation receives letters or packages.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Mailing',
                        },
                        {
                          description: 'The main location where work is conducted.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Principal Place of Business',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of address types',
      tags: ['Address Types'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(BusinessNameLifecycleStateSchema, {
                    examples: [
                      [
                        {
                          description: 'The Business Name has been approved.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Approved',
                        },
                        {
                          description: 'The Business Name has expired.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Expired',
                        },
                        {
                          description: 'The Business Name has been issued.',
                          id: '123e4567-e89b-12d3-a456-426655440003',
                          name: 'Issued',
                        },
                        {
                          description: 'The Business Name is pending approval.',
                          id: '123e4567-e89b-12d3-a456-426655440004',
                          name: 'Pending Approval',
                        },
                        {
                          description: 'The Business Name has been suspended.',
                          id: '123e4567-e89b-12d3-a456-426655440005',
                          name: 'Suspended',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of business name lifecycle states',
      tags: ['Business Name Lifecycle States'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(ElectronicAddressTypeSchema, {
                    examples: [
                      [
                        {
                          description: 'An address used to send and receive emails.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Email',
                        },
                        {
                          description: 'A number used to send and receive faxes.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Fax',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of electronic address types',
      tags: ['Electronic Address Types'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(GenderSchema, {
                    examples: [
                      [
                        { gender: 'Not Known', id: '123e4567-e89b-12d3-a456-426655440001' },
                        { gender: 'Male', id: '123e4567-e89b-12d3-a456-426655440002' },
                        { gender: 'Female', id: '123e4567-e89b-12d3-a456-426655440003' },
                        { gender: 'Not Applicable', id: '123e4567-e89b-12d3-a456-426655440004' },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of genders',
      tags: ['Genders'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(LegalEntityTypeSchema, {
                    examples: [
                      [
                        {
                          description:
                            "If you operate as a sole trader, you're responsible for all aspects of the business, including any debts the business incurs.",
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Sole Trader',
                        },
                        {
                          description:
                            'A partnership is two or more individuals or organisations who do business as partners or receive income jointly.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Partnership',
                        },
                        {
                          description:
                            'A joint venture is two or more people or entities who join to do business together for a particular purpose, usually a single project, rather than as an ongoing business.',
                          id: '123e4567-e89b-12d3-a456-426655440003',
                          name: 'Joint Venture',
                        },
                        {
                          description:
                            'A company is a separate legal entity. This means it has the same rights as a natural person and can incur debt, sue and be sued.',
                          id: '123e4567-e89b-12d3-a456-426655440004',
                          name: 'Company',
                        },
                        {
                          description:
                            'A trust is an obligation imposed on a person – the trustee – to hold property or assets (e.g. business assets) for the benefit of others (known as beneficiaries).',
                          id: '123e4567-e89b-12d3-a456-426655440005',
                          name: 'Trust',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of legal entity types',
      tags: ['Legal Entity Types'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(LicenseLifecycleStateSchema, {
                    examples: [
                      [
                        {
                          description: 'The License has been approved.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Approved',
                        },
                        {
                          description: 'The License has expired.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Expired',
                        },
                        {
                          description: 'The License has been issued.',
                          id: '123e4567-e89b-12d3-a456-426655440003',
                          name: 'Issued',
                        },
                        {
                          description: 'The License is pending approval.',
                          id: '123e4567-e89b-12d3-a456-426655440004',
                          name: 'Pending Approval',
                        },
                        {
                          description: 'The License has been suspended.',
                          id: '123e4567-e89b-12d3-a456-426655440005',
                          name: 'Suspended',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of license lifecycle states',
      tags: ['License Lifecycle States'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(LicenseTypeSchema, {
                    examples: [
                      [
                        {
                          description:
                            'To conduct a financial services business in Australia, you must have an Australian Financial Services (AFS) licence.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Australian Financial Services License',
                        },
                        {
                          description:
                            'To conduct a <insert-name-here> business you must have a 2B licence.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: '2B License',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of license types',
      tags: ['License Types'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(NameDirectionSchema, {
                    examples: [
                      [
                        {
                          description:
                            'The full name or formal salutation is rendered left to right.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'left-to-right',
                        },
                        {
                          description:
                            'The full name or formal salutation is rendered right to left.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'right-to-left',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of name directions',
      tags: ['Name Directions'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(NamePrefixSchema, {
                    examples: [
                      [
                        {
                          description:
                            'A title used before a family name or formal salutation to address a man.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Mr',
                        },
                        {
                          description:
                            'A title used before a family name or formal salutation to address a woman.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Ms',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of name prefixes',
      tags: ['Name Prefixes'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(NameTypeSchema, {
                    examples: [
                      [
                        {
                          description: 'An alternate name used by a party.',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'Alias',
                        },
                        {
                          description: 'The primary name used by a party.',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'Principal Name',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of name types',
      tags: ['Name Types'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(RegisteredIdentifierTypeSchema, {
                    examples: [
                      [
                        {
                          description:
                            'An Australian Business Number (ABN) is a unique eleven-character number issued by the Australian Business Register (ABR).',
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          name: 'ABN',
                        },
                        {
                          description:
                            'An Australian Company Number (ACN) is a unique nine-character number issued by the Australian Securities and Investments Commission (ASIC).',
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          name: 'ACN',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of registered identifier types',
      tags: ['Registered Identifier Types'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(RoleSchema, {
                    examples: [
                      [
                        {
                          id: '123e4567-e89b-12d3-a456-426655440001',
                          reciprocalRole: 'Company',
                          reciprocalRoleDescription: 'An incorporated legal entity.',
                          relationship: 'Directorship',
                          role: 'Director',
                          roleDescription:
                            "An individual responsible for managing a company's business activities.",
                        },
                        {
                          id: '123e4567-e89b-12d3-a456-426655440002',
                          reciprocalRole: 'Employer',
                          reciprocalRoleDescription:
                            'An individual or organisation that employs people.',
                          relationship: 'Employment',
                          role: 'Employee',
                          roleDescription: 'An individual employed for wages or salary.',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthenticatedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a list of roles',
      tags: ['Roles'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ apikey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
