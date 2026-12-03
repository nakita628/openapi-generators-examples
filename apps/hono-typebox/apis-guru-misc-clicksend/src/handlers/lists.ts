import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    tbValidator(
      'json',
      Type.Object(
        { list_name: Type.String({ description: 'Your contact list name.' }) },
        { examples: [{ list_name: 'ListCT3QrVL4od' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    tbValidator(
      'param',
      Type.Object({
        from_list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        contact_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        to_list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { list_name: Type.Optional(Type.String({ description: 'Your new contact list name.' })) },
        { examples: [{ list_name: 'ListlPJf33ksjP' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/contacts',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          address_city: Type.Optional(Type.String({ description: 'Contact city.' })),
          address_country: Type.Optional(
            Type.String({ description: 'Contact two-letter country code defined in ISO 3166.' }),
          ),
          address_line_1: Type.Optional(Type.String({ description: 'Contact address line 1.' })),
          address_line_2: Type.Optional(Type.String({ description: 'Contact address line 2.' })),
          address_postal_code: Type.Optional(Type.String({ description: 'Contact postal code.' })),
          address_state: Type.Optional(Type.String({ description: 'Contact state.' })),
          custom_1: Type.Optional(Type.String({ description: 'Contact custom 1 text.' })),
          custom_2: Type.Optional(Type.String({ description: 'Contact custom 2 text.' })),
          custom_3: Type.Optional(Type.String({ description: 'Contact custom 3 text.' })),
          custom_4: Type.Optional(Type.String({ description: 'Contact custom 4 text.' })),
          email: Type.Optional(Type.String({ description: 'Contact email.' })),
          fax_number: Type.Optional(Type.String({ description: 'Contact fax number.' })),
          first_name: Type.Optional(Type.String({ description: 'Contact firstname.' })),
          last_name: Type.Optional(Type.String({ description: 'Contact lastname.' })),
          organization_name: Type.Optional(Type.String({ description: 'Your organization name.' })),
          phone_number: Type.String({ description: 'Contact phone number in E.164 format.' }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts/:contact_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        contact_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        contact_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          address_city: Type.Optional(Type.String({ description: 'Contact city.' })),
          address_country: Type.Optional(
            Type.String({ description: 'Contact two-letter country code defined in ISO 3166.' }),
          ),
          address_line_1: Type.Optional(Type.String({ description: 'Contact address line 1.' })),
          address_line_2: Type.Optional(Type.String({ description: 'Contact address line 2.' })),
          address_postal_code: Type.Optional(Type.String({ description: 'Contact postal code.' })),
          address_state: Type.Optional(Type.String({ description: 'Contact state.' })),
          custom_1: Type.Optional(Type.String({ description: 'Contact custom 1 text.' })),
          custom_2: Type.Optional(Type.String({ description: 'Contact custom 2 text.' })),
          custom_3: Type.Optional(Type.String({ description: 'Contact custom 3 text.' })),
          custom_4: Type.Optional(Type.String({ description: 'Contact custom 4 text.' })),
          email: Type.Optional(Type.String({ description: 'Contact email.' })),
          fax_number: Type.Optional(Type.String({ description: 'Contact fax number.' })),
          first_name: Type.Optional(Type.String({ description: 'Contact firstname.' })),
          last_name: Type.Optional(Type.String({ description: 'Contact lastname.' })),
          organization_name: Type.Optional(
            Type.String({ description: 'Contact organization name.' }),
          ),
          phone_number: Type.Optional(
            Type.String({ description: 'Contact phone number in E.164 format.' }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id/contacts/:contact_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        contact_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String(), list_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          field_order: Type.Array(Type.Any(), {
            description: 'Your field order for your contact import file.',
          }),
          file_url: Type.String({ description: 'Path to your CSV import file.' }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import-csv-preview',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { file_url: Type.String({ description: 'Path to your CSV import file.' }) },
        { examples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/import-fields',
    tbValidator('param', Type.Object({ list_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-duplicates',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          fields: Type.Array(Type.Any(), {
            description: "List of Contact's fields to be used for checking.",
          }),
        },
        {
          examples: [
            {
              fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-opted-out-contacts/:opt_out_list_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        opt_out_list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
