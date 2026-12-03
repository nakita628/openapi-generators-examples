import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filters[attributes.name]': Schema.optionalKey(Schema.String),
          linkedContactsIds: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          linkedDealsIds: Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Attributes for company creation',
              jsonSchemaExamples: [
                {
                  domain: 'https://example.com',
                  industry: 'Fabric',
                  owner: '60e68d60582a3b006f524197',
                },
              ],
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Country code if phone_number is passed in attributes.',
                jsonSchemaExamples: [91],
              }),
          ),
          linkedContactsIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Contact ids to be linked with company',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          linkedDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids to be linked with company',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of company',
            jsonSchemaExamples: ['company'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/import',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) company_id [brevo mongoID to update companies] (b) associated_contact (c) associated_deal (f) any other attribute with internal name\n',
              jsonSchemaExamples: [false],
            }),
          ),
          mapping: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on company ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/link-unlink/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkContactIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Contact ids for contacts to be linked with company',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          linkDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals to be linked with company',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          unlinkContactIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Contact ids for contacts to be unlinked from company',
              jsonSchemaExamples: [[4, 5, 6]],
            }),
          ),
          unlinkDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals to be unlinked from company',
              jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Attributes for company update',
              jsonSchemaExamples: [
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
          countryCode: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Country code if phone_number is passed in attributes.',
                jsonSchemaExamples: [91],
              }),
          ),
          linkedContactsIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          linkedDealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warning - Using PATCH on linkedDealsIds replaces the list of linked deals. Omitted IDs will be removed.',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of company',
              jsonSchemaExamples: ['company'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
