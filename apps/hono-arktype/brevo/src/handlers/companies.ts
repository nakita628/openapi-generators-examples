import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    sValidator(
      'query',
      type({
        'filters[attributes.name]?': 'string',
        'linkedContactsIds?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'linkedDealsIds?': 'string',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    sValidator(
      'json',
      type({
        'attributes?': type({}).describe('Attributes for company creation'),
        'countryCode?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Country code if phone_number is passed in attributes.'),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids to be linked with company'),
        'linkedDealsIds?': type('string[]').describe('Deal ids to be linked with company'),
        name: type('string').describe('Name of company'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/import',
    sValidator(
      'form',
      type({
        'file?': type('File').describe(
          'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
        ),
        'mapping?': type({}).describe(
          'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/link-unlink/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'linkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be linked with company'),
        'linkDealsIds?': type('string[]').describe('Deal ids for deals to be linked with company'),
        'unlinkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be unlinked from company'),
        'unlinkDealsIds?': type('string[]').describe(
          'Deal ids for deals to be unlinked from company',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/companies/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/companies/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/companies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'attributes?': type({}).describe('Attributes for company update'),
        'countryCode?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Country code if phone_number is passed in attributes.'),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
          ),
        'linkedDealsIds?': type('string[]').describe(
          'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
        ),
        'name?': type('string').describe('Name of company'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
