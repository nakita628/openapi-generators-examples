import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, CompanySchema, ErrorModelResponse } from '../components'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      items: v.pipe(v.array(CompanySchema), v.description('List of companies')),
                    }),
                  ),
                  v.description('List of companies'),
                ),
              ),
            },
          },
          description: 'Returns companies list with filters',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all Companies',
      description:
        'Retrieve a paginated list of companies with optional filtering, sorting, and search capabilities. Results are sorted by creation date in descending order by default, and can be filtered by attributes, linked contacts, linked deals, or modification/creation timestamps.',
      tags: ['Companies'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'filters[attributes.name]': v.string(),
          linkedContactsIds: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          linkedDealsIds: v.string(),
          modifiedSince: v.string(),
          createdSince: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort: v.picklist(['asc', 'desc']),
          sortBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Unique company id'),
                      v.metadata({ examples: ['61a5cd07ca1347c82306ad06'] }),
                    ),
                  }),
                  v.description('Created company id'),
                ),
              ),
            },
          },
          description: 'Created new Company',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Create a company',
      description:
        'Create a new CRM company with the specified name, attributes, and optional associations to contacts and deals. The company name is required, and you can optionally provide a country code when a phone number attribute is included.',
      tags: ['Companies'],
    }),
    validator(
      'json',
      v.object({
        attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Attributes for company creation'),
            v.metadata({
              examples: [
                {
                  domain: 'https://example.com',
                  industry: 'Fabric',
                  owner: '60e68d60582a3b006f524197',
                },
              ],
            }),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Country code if phone_number is passed in attributes.'),
            v.metadata({ examples: [91] }),
          ),
        ),
        linkedContactsIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Contact ids to be linked with company'),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
        ),
        linkedDealsIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Deal ids to be linked with company'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of company'),
          v.metadata({ examples: ['company'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/import',
    describeRoute({
      description: 'Import companies from a CSV file with mapping options.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    processId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The ID of the import process'),
                      v.metadata({ examples: [50] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully imported companies',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Bad request : With reason'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'Import companies(creation and updation)',
      tags: ['Companies'],
    }),
    validator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.file(),
            v.description(
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
            ),
            v.metadata({ examples: [false] }),
          ),
          mapping: v.pipe(
            v.object({}),
            v.description(
              'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/link-unlink/:id',
    describeRoute({
      responses: {
        '204': { description: 'Successfully linked/unlinked contacts and deals with the company.' },
        '400': ErrorModelResponse,
      },
      summary: 'Link and Unlink company with contact and deal',
      description:
        'Link or unlink contacts and deals with a specific company in a single request. You can simultaneously link new contacts/deals and unlink existing ones by providing the respective ID arrays in the request body.',
      tags: ['Companies'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          linkContactIds: v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Contact ids for contacts to be linked with company'),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
          linkDealsIds: v.pipe(
            v.array(v.string()),
            v.description('Deal ids for deals to be linked with company'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          unlinkContactIds: v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Contact ids for contacts to be unlinked from company'),
            v.metadata({ examples: [[4, 5, 6]] }),
          ),
          unlinkDealsIds: v.pipe(
            v.array(v.string()),
            v.description('Deal ids for deals to be unlinked from company'),
            v.metadata({
              examples: [
                ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CompanySchema) } },
          description: 'Returns the Company',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Get a company',
      description:
        'Retrieve the full details of a single company by its identifier, including its attributes, linked contacts, and linked deals. Returns a 404 error if the company does not exist, or a 403 error if the user lacks permission to view the company.',
      tags: ['Companies'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:id',
    describeRoute({
      responses: {
        '204': { description: 'When company deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Delete a company',
      description:
        'Permanently delete a company by its identifier. The requesting user must be the company owner or have manage permission on companies; otherwise, a 403 Forbidden error is returned.',
      tags: ['Companies'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CompanySchema) } },
          description: 'Company updated successfully',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when company id is not found',
        },
      },
      summary: 'Update a company',
      description:
        "Update an existing company''s attributes, name, linked contacts, or linked deals. Note that passing `linkedContactsIds` or `linkedDealsIds` replaces the entire list of associations, so omitted IDs will be removed. The company name cannot be set to an empty string.",
      tags: ['Companies'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          attributes: v.pipe(
            v.object({}),
            v.description('Attributes for company update'),
            v.metadata({
              examples: [
                {
                  category: 'label_2',
                  date: '2022-05-04T00:00:00+05:30',
                  domain: 'xyz',
                  industry: 'flipkart',
                  number_of_contacts: 1,
                  number_of_employees: 100,
                  owner: '5b1a17d914b73d35a76ca0c7',
                  phone_number: '81718441912',
                  revenue: 10000.34222,
                },
              ],
            }),
          ),
          countryCode: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Country code if phone_number is passed in attributes.'),
            v.metadata({ examples: [91] }),
          ),
          linkedContactsIds: v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            ),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
          linkedDealsIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
            ),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of company'),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
