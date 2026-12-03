import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator(
      'json',
      v.pipe(
        v.object({ list_name: v.pipe(v.string(), v.description('Your contact list name.')) }),
        v.metadata({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    sValidator(
      'param',
      v.object({
        from_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        to_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({ list_name: v.pipe(v.string(), v.description('Your new contact list name.')) }),
        ),
        v.metadata({ examples: [{ list_name: 'ListlPJf33ksjP' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
          address_country: v.optional(
            v.pipe(
              v.string(),
              v.description('Contact two-letter country code defined in ISO 3166.'),
            ),
          ),
          address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
          address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
          address_postal_code: v.optional(
            v.pipe(v.string(), v.description('Contact postal code.')),
          ),
          address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
          custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
          custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
          custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
          custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
          email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
          fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
          first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
          last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
          organization_name: v.optional(
            v.pipe(v.string(), v.description('Your organization name.')),
          ),
          phone_number: v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
        }),
        v.metadata({
          examples: [
            {
              address_city: 'Nevada',
              address_country: 'US',
              address_line_1: 'Block 2',
              address_line_2: 'Cool Bldg.',
              address_postal_code: '36063',
              address_state: 'Las Vegas',
              custom_1: 'Custom 1',
              custom_2: 'Custom 2',
              custom_3: 'Custom 3',
              custom_4: 'Custom 4',
              email: 'ellen@diaz.com',
              fax_number: '+16783270696',
              first_name: 'Ellen',
              last_name: 'Diaz',
              organization_name: 'Awesome Organization',
              phone_number: '+16783270696',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            address_city: v.pipe(v.string(), v.description('Contact city.')),
            address_country: v.pipe(
              v.string(),
              v.description('Contact two-letter country code defined in ISO 3166.'),
            ),
            address_line_1: v.pipe(v.string(), v.description('Contact address line 1.')),
            address_line_2: v.pipe(v.string(), v.description('Contact address line 2.')),
            address_postal_code: v.pipe(v.string(), v.description('Contact postal code.')),
            address_state: v.pipe(v.string(), v.description('Contact state.')),
            custom_1: v.pipe(v.string(), v.description('Contact custom 1 text.')),
            custom_2: v.pipe(v.string(), v.description('Contact custom 2 text.')),
            custom_3: v.pipe(v.string(), v.description('Contact custom 3 text.')),
            custom_4: v.pipe(v.string(), v.description('Contact custom 4 text.')),
            email: v.pipe(v.string(), v.description('Contact email.')),
            fax_number: v.pipe(v.string(), v.description('Contact fax number.')),
            first_name: v.pipe(v.string(), v.description('Contact firstname.')),
            last_name: v.pipe(v.string(), v.description('Contact lastname.')),
            organization_name: v.pipe(v.string(), v.description('Contact organization name.')),
            phone_number: v.pipe(
              v.string(),
              v.description('Contact phone number in E.164 format.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              address_city: 'Nevada',
              address_country: 'US',
              address_line_1: 'Block 6',
              address_line_2: 'Cool Bldg.',
              address_postal_code: '36063',
              address_state: 'Las Vegas',
              custom_1: 'Custom S72oJ9Teba',
              custom_2: 'Custom NvrRJrKWeq',
              custom_3: 'Custom 2ws94p1Dop',
              custom_4: 'Custom Ku0AaIS5xb',
              email: 'ellen@diaz.com',
              fax_number: '+16783276356',
              first_name: 'Ellen',
              last_name: 'Diaz',
              organization_name: 'Awesome Organization',
              phone_number: '+16783275492',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        contact_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    sValidator('param', v.object({ filename: v.string(), list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          field_order: v.pipe(
            v.array(v.any()),
            v.description('Your field order for your contact import file.'),
          ),
          file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
        }),
        v.metadata({
          examples: [
            {
              field_order: [
                'phone',
                'first_name',
                'last_name',
                'custom1',
                'custom2',
                'custom3',
                'custom4',
                'fax_number',
                'organization_name',
                'email',
                'address_line_1',
                'address_line_2',
                'address_city',
                'address_state',
                'address_postal_code',
                'address_country',
              ],
              file_url: 'http://yourdomain.com/import.csv',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import-csv-preview',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')) }),
        v.metadata({
          examples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/import-fields',
    sValidator('param', v.object({ list_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-duplicates',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          fields: v.pipe(
            v.array(v.any()),
            v.description("List of Contact's fields to be used for checking."),
          ),
        }),
        v.metadata({
          examples: [
            {
              fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-opted-out-contacts/:opt_out_list_id',
    sValidator(
      'param',
      v.object({
        list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        opt_out_list_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
