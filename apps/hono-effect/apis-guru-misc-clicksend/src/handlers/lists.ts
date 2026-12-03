import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_name: Schema.String.annotate({ description: 'Your contact list name.' }),
        }).annotate({ jsonSchemaExamples: [{ list_name: 'ListCT3QrVL4od' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          contact_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          to_list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your new contact list name.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ list_name: 'ListlPJf33ksjP' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_city: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact city.' }),
          ),
          address_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Contact two-letter country code defined in ISO 3166.',
            }),
          ),
          address_line_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 1.' }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 2.' }),
          ),
          address_postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact postal code.' }),
          ),
          address_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact state.' }),
          ),
          custom_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 1 text.' }),
          ),
          custom_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 2 text.' }),
          ),
          custom_3: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 3 text.' }),
          ),
          custom_4: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 4 text.' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email.' })),
          fax_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact fax number.' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact firstname.' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact lastname.' }),
          ),
          organization_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your organization name.' }),
          ),
          phone_number: Schema.String.annotate({
            description: 'Contact phone number in E.164 format.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          contact_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          contact_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_city: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact city.' }),
          ),
          address_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Contact two-letter country code defined in ISO 3166.',
            }),
          ),
          address_line_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 1.' }),
          ),
          address_line_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact address line 2.' }),
          ),
          address_postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact postal code.' }),
          ),
          address_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact state.' }),
          ),
          custom_1: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 1 text.' }),
          ),
          custom_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 2 text.' }),
          ),
          custom_3: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 3 text.' }),
          ),
          custom_4: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact custom 4 text.' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email.' })),
          fax_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact fax number.' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact firstname.' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact lastname.' }),
          ),
          organization_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact organization name.' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact phone number in E.164 format.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          contact_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String, list_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_order: Schema.Array(Schema.Unknown).annotate({
            description: 'Your field order for your contact import file.',
          }),
          file_url: Schema.String.annotate({ description: 'Path to your CSV import file.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_url: Schema.String.annotate({ description: 'Path to your CSV import file.' }),
        }).annotate({
          jsonSchemaExamples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/import-fields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-duplicates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(Schema.Unknown).annotate({
            description: "List of Contact's fields to be used for checking.",
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          opt_out_list_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
