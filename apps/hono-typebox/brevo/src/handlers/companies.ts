import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    tbValidator(
      'query',
      Type.Object({
        'filters[attributes.name]': Type.Optional(Type.String()),
        linkedContactsIds: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        linkedDealsIds: Type.Optional(Type.String()),
        modifiedSince: Type.Optional(Type.String()),
        createdSince: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Attributes for company creation',
              examples: [
                {
                  domain: 'https://example.com',
                  industry: 'Fabric',
                  owner: '60e68d60582a3b006f524197',
                },
              ],
            },
          ),
        ),
        countryCode: Type.Optional(
          Type.Integer({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          }),
        ),
        linkedContactsIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids to be linked with company',
            examples: [[1, 2, 3]],
          }),
        ),
        linkedDealsIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Deal ids to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        name: Type.String({ description: 'Name of company', examples: ['company'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/import',
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({
            description:
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
            examples: [false],
          }),
        ),
        mapping: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/link-unlink/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        linkContactIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids for contacts to be linked with company',
            examples: [[1, 2, 3]],
          }),
        ),
        linkDealsIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Deal ids for deals to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        unlinkContactIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids for contacts to be unlinked from company',
            examples: [[4, 5, 6]],
          }),
        ),
        unlinkDealsIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Deal ids for deals to be unlinked from company',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/companies/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/companies/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/companies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Attributes for company update',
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
            },
          ),
        ),
        countryCode: Type.Optional(
          Type.Integer({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          }),
        ),
        linkedContactsIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          }),
        ),
        linkedDealsIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        name: Type.Optional(Type.String({ description: 'Name of company', examples: ['company'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
