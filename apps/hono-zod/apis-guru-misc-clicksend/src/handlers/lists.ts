import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator(
      'json',
      z
        .object({ list_name: z.string().meta({ description: 'Your contact list name.' }) })
        .meta({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    sValidator(
      'param',
      z.object({
        from_list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        to_list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          list_name: z
            .string()
            .meta({ description: 'Your new contact list name.' })
            .exactOptional(),
        })
        .meta({ examples: [{ list_name: 'ListlPJf33ksjP' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
          address_country: z
            .string()
            .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
            .exactOptional(),
          address_line_1: z
            .string()
            .meta({ description: 'Contact address line 1.' })
            .exactOptional(),
          address_line_2: z
            .string()
            .meta({ description: 'Contact address line 2.' })
            .exactOptional(),
          address_postal_code: z
            .string()
            .meta({ description: 'Contact postal code.' })
            .exactOptional(),
          address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
          custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
          custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
          custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
          custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
          email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
          fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
          first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
          last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
          organization_name: z
            .string()
            .meta({ description: 'Your organization name.' })
            .exactOptional(),
          phone_number: z.string().meta({ description: 'Contact phone number in E.164 format.' }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
          address_country: z
            .string()
            .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
            .exactOptional(),
          address_line_1: z
            .string()
            .meta({ description: 'Contact address line 1.' })
            .exactOptional(),
          address_line_2: z
            .string()
            .meta({ description: 'Contact address line 2.' })
            .exactOptional(),
          address_postal_code: z
            .string()
            .meta({ description: 'Contact postal code.' })
            .exactOptional(),
          address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
          custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
          custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
          custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
          custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
          email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
          fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
          first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
          last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
          organization_name: z
            .string()
            .meta({ description: 'Contact organization name.' })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ description: 'Contact phone number in E.164 format.' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        contact_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string(), list_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          field_order: z
            .array(z.any())
            .meta({ description: 'Your field order for your contact import file.' }),
          file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import-csv-preview',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ file_url: z.string().meta({ description: 'Path to your CSV import file.' }) })
        .meta({ examples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/import-fields',
    sValidator('param', z.object({ list_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-duplicates',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          fields: z
            .array(z.any())
            .meta({ description: "List of Contact's fields to be used for checking." }),
        })
        .meta({
          examples: [
            {
              fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-opted-out-contacts/:opt_out_list_id',
    sValidator(
      'param',
      z.object({
        list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        opt_out_list_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
