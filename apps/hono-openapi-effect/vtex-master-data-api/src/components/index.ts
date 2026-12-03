import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArEVentilaOSchema = Schema.Struct({
  Date: Schema.String,
  Point: Schema.Number.check(Schema.isInt32()),
  Until: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
    ],
  })
  .annotate({ identifier: 'ArEVentilaO' })

export type ArEVentilaO = Schema.Schema.Type<typeof ArEVentilaOSchema>

export const DEPRECATEDDocumentRequestSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({ description: 'This can be any JSON document field.' }),
  ),
})
  .annotate({ description: 'This can be any pure JSON document.' })
  .annotate({ identifier: 'DEPRECATED_DocumentRequest' })

export type DEPRECATEDDocumentRequest = Schema.Schema.Type<typeof DEPRECATEDDocumentRequestSchema>

export const ScoresSchema = Schema.Struct({
  'Ar e Ventilação': Schema.Array(ArEVentilaOSchema).annotate({ description: '' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    ],
  })
  .annotate({ identifier: 'Scores' })

export type Scores = Schema.Schema.Type<typeof ScoresSchema>

export const DepartmentVisitedTagSchema = Schema.Struct({
  DisplayValue: Schema.String,
  Scores: ScoresSchema,
})
  .annotate({
    jsonSchemaExamples: [
      {
        DisplayValue: 'Ar e Ventilação',
        Scores: {
          'Ar e Ventilação': [
            {
              Date: '2016-10-18T16:53:31.0842607Z',
              Point: 1,
              Until: '2017-04-16T16:53:31.0842607Z',
            },
          ],
        },
      },
    ],
  })
  .annotate({ identifier: 'DepartmentVisitedTag' })

export type DepartmentVisitedTag = Schema.Schema.Type<typeof DepartmentVisitedTagSchema>

export const DocumentSchema = Schema.Struct({
  accountId: Schema.String,
  accountName: Schema.String,
  carttag: Schema.NullOr(Schema.String),
  checkouttag: Schema.NullOr(Schema.String),
  dataEntityId: Schema.String,
  departmentVisitedTag: DepartmentVisitedTagSchema,
  email: Schema.String,
  followers: Schema.Array(Schema.String).annotate({ description: '' }),
  id: Schema.String,
  rclastsession: Schema.String,
  rclastsessiondate: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        accountId: 'my-account-id',
        accountName: 'my-account',
        carttag: null,
        checkouttag: null,
        dataEntityId: 'Client',
        departmentVisitedTag: {
          DisplayValue: 'Ar e Ventilação',
          Scores: {
            'Ar e Ventilação': [
              {
                Date: '2016-10-18T16:53:31.0842607Z',
                Point: 1,
                Until: '2017-04-16T16:53:31.0842607Z',
              },
            ],
          },
        },
        email: 'teste@mail.com',
        followers: [],
        id: 'my-id',
        rclastsession: '163054c0-954f-11e6-891e-4d2b1c3450a4',
        rclastsessiondate: '2016-10-18T16:53:00',
      },
    ],
  })
  .annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentRequestSchema = Schema.Record(
  Schema.String,
  Schema.String.annotate({ description: 'JSON document fields.' }),
)
  .annotate({
    description: 'This can be any pure JSON document. Add new _Key-Value_ pairs to test.',
  })
  .annotate({ identifier: 'DocumentRequest' })

export type DocumentRequest = Schema.Schema.Type<typeof DocumentRequestSchema>

export const GetversionSchema = Schema.Struct({
  author: Schema.String,
  document: DocumentSchema,
  id: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        author: 'user-id',
        document: {
          accountId: 'my-account-id',
          accountName: 'my-account',
          carttag: null,
          checkouttag: null,
          dataEntityId: 'Client',
          departmentVisitedTag: {
            DisplayValue: 'Ar e Ventilação',
            Scores: {
              'Ar e Ventilação': [
                {
                  Date: '2016-10-18T16:53:31.0842607Z',
                  Point: 1,
                  Until: '2017-04-16T16:53:31.0842607Z',
                },
              ],
            },
          },
          email: 'teste@mail.com',
          followers: [],
          id: 'my-id',
          rclastsession: '163054c0-954f-11e6-891e-4d2b1c3450a4',
          rclastsessiondate: '2016-10-18T16:53:00',
        },
        id: 'version-id',
      },
    ],
  })
  .annotate({ identifier: 'Getversion' })

export type Getversion = Schema.Schema.Type<typeof GetversionSchema>

export const ListversionSchema = Schema.Struct({
  date: Schema.String,
  document: Schema.optionalKey(Schema.Struct({})),
  id: Schema.String,
}).annotate({ identifier: 'Listversion' })

export type Listversion = Schema.Schema.Type<typeof ListversionSchema>

export const NameSchema = Schema.Struct({ type: Schema.String })
  .annotate({ jsonSchemaExamples: [{ type: 'string' }] })
  .annotate({ identifier: 'Name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PropertiesSchema = Schema.Struct({ name: NameSchema })
  .annotate({ jsonSchemaExamples: [{ name: { type: 'string' } }] })
  .annotate({ identifier: 'Properties' })

export type Properties = Schema.Schema.Type<typeof PropertiesSchema>

export const PutindicesRequestSchema = Schema.Struct({
  fields: Schema.String.annotate({ description: 'Comma-separted fields of the index' }),
  multiple: Schema.Boolean.annotate({
    description:
      'Determines whether the values need to be unique. If false, values must be unique.',
  }),
  name: Schema.String.annotate({ description: 'Name to identify the index' }),
})
  .annotate({ jsonSchemaExamples: [{ fields: 'fieldName', multiple: false, name: 'indexName' }] })
  .annotate({ identifier: 'PutindicesRequest' })

export type PutindicesRequest = Schema.Schema.Type<typeof PutindicesRequestSchema>

export const SaveschemabynameRequestSchema = Schema.Struct({ properties: PropertiesSchema })
  .annotate({ jsonSchemaExamples: [{ properties: { name: { type: 'string' } } }] })
  .annotate({ identifier: 'SaveschemabynameRequest' })

export type SaveschemabynameRequest = Schema.Schema.Type<typeof SaveschemabynameRequestSchema>

export const UsingFieldsAllSchema = Schema.Struct({
  accountId: Schema.String,
  accountName: Schema.String,
  dataEntityId: Schema.String,
  id: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        accountId: '14af940d-9300-4279-9355-61d44c2ff879',
        accountName: 'my-store-name',
        dataEntityId: 'Client',
        id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })
  .annotate({ identifier: 'Using_fields_all' })

export type UsingFieldsAll = Schema.Schema.Type<typeof UsingFieldsAllSchema>

export const ValidatedocumentbyclustersRequestSchema = Schema.Struct({
  name: Schema.String,
  rule: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ name: 'male', rule: 'gender=male' }] })
  .annotate({ identifier: 'ValidatedocumentbyclustersRequest' })

export type ValidatedocumentbyclustersRequest = Schema.Schema.Type<
  typeof ValidatedocumentbyclustersRequestSchema
>

export const CreateUpdateAddressRequestsSchema = Schema.Struct({
  addressName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Address name.',
      jsonSchemaExamples: ['My house'],
    }),
  ),
  addressType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
      jsonSchemaExamples: ['residential'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'City of the shipping address.',
      jsonSchemaExamples: ['Rio de Janeiro'],
    }),
  ),
  complement: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Complement to the shipping address in case it applies.',
      jsonSchemaExamples: ['3rd floor'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Three letter ISO code of the country of the shipping address.',
      jsonSchemaExamples: ['BRA'],
    }),
  ),
  neighborhood: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Neighborhood of the address.',
      jsonSchemaExamples: ['Botafogo'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Number of the building, house or apartment in the shipping address.',
      jsonSchemaExamples: ['300'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Postal Code.',
      jsonSchemaExamples: ['12345-000'],
    }),
  ),
  receiverName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the person who is going to receive the order.',
      jsonSchemaExamples: ['Clark Kent.'],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      jsonSchemaExamples: ['Grey building'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'State of the shipping address.',
      jsonSchemaExamples: ['Rio de Janeiro'],
    }),
  ),
  street: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Street of the address.',
      jsonSchemaExamples: ['Praia de Botafogo'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of the customer to whom the address belongs.',
      jsonSchemaExamples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
    }),
  ),
}).annotate({ identifier: 'createUpdateAddressRequests' })

export type CreateUpdateAddressRequests = Schema.Schema.Type<
  typeof CreateUpdateAddressRequestsSchema
>

export const CreateUpdateProfileRequestsSchema = Schema.Struct({
  document: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Client document.',
      jsonSchemaExamples: ['12345678900'],
    }),
  ),
  documentType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Client document type.',
      jsonSchemaExamples: ['CPF'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Client email address.',
      jsonSchemaExamples: ['clark.kent@examplemail.com'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Client first name.',
      jsonSchemaExamples: ['Clark'],
    }),
  ),
  isCorporate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates whether client is corporate.',
      jsonSchemaExamples: [false],
    }),
  ),
  isNewsletterOptIn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates whether client otped to receive the store newsletter.',
      jsonSchemaExamples: [false],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Client last name.',
      jsonSchemaExamples: ['Kent'],
    }),
  ),
  localeDefault: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Default locale, used to set store language and currency, for example.',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Client telephone number.',
      jsonSchemaExamples: ['+12025550195'],
    }),
  ),
}).annotate({ identifier: 'createUpdateProfileRequests' })

export type CreateUpdateProfileRequests = Schema.Schema.Type<
  typeof CreateUpdateProfileRequestsSchema
>

export const DocumentResponseSchema = Schema.Struct({
  Href: Schema.String.annotate({ description: 'Document reference URL.' }),
  Id: Schema.String.annotate({ description: 'ID of the document that was created or updated.' }),
}).annotate({ identifier: 'documentResponse' })

export type DocumentResponse = Schema.Schema.Type<typeof DocumentResponseSchema>

export const AcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['application/json'] })),
)
export const RESTRangeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['resources=0-10'] })),
)
export const FieldsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document'))),
  ),
)
export const KeywordParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['String to search'] })),
)
export const SchemaParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
)
export const SizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt())
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
  ),
)
export const SortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('firstName ASC'))),
  ),
)
export const TokenParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{tokenValueExample}'))),
  ),
)
export const WhereParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
  ),
)
export const DataEntityNameParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['Client'] })),
)
export const IdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  ),
)
export const IndexNameParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] })),
)
export const SchemaNameParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] })),
)
export const VersionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456789abc'))),
  ),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
