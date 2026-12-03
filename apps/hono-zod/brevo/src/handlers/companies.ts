import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    sValidator(
      'query',
      z.object({
        'filters[attributes.name]': z.string().exactOptional(),
        linkedContactsIds: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        linkedDealsIds: z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    sValidator(
      'json',
      z.object({
        attributes: z
          .object({})
          .meta({
            description: 'Attributes for company creation',
            examples: [
              {
                domain: 'https://example.com',
                industry: 'Fabric',
                owner: '60e68d60582a3b006f524197',
              },
            ],
          })
          .exactOptional(),
        countryCode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with company', examples: [[1, 2, 3]] })
          .exactOptional(),
        linkedDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of company', examples: ['company'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/import',
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
            examples: [false],
          })
          .exactOptional(),
        mapping: z
          .object({})
          .meta({
            description:
              'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/link-unlink/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with company',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        linkDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals to be linked with company',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from company',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
        unlinkDealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals to be unlinked from company',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/companies/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/companies/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/companies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        attributes: z
          .object({})
          .meta({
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
          })
          .exactOptional(),
        countryCode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Country code if phone_number is passed in attributes.',
            examples: [91],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        linkedDealsIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of company', examples: ['company'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
