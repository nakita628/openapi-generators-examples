import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArEVentilaOSchema = z
  .object({ Date: z.string(), Point: z.int32(), Until: z.string() })
  .meta({
    examples: [
      { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
    ],
  })

export type ArEVentilaO = z.infer<typeof ArEVentilaOSchema>

export const DEPRECATEDDocumentRequestSchema = z
  .object({
    field: z.string().meta({ description: 'This can be any JSON document field.' }).exactOptional(),
  })
  .meta({ description: 'This can be any pure JSON document.' })

export type DEPRECATEDDocumentRequest = z.infer<typeof DEPRECATEDDocumentRequestSchema>

export const ScoresSchema = z
  .object({ 'Ar e Ventilação': z.array(ArEVentilaOSchema).meta({ description: '' }) })
  .meta({
    examples: [
      {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    ],
  })

export type Scores = z.infer<typeof ScoresSchema>

export const DepartmentVisitedTagSchema = z
  .object({ DisplayValue: z.string(), Scores: ScoresSchema })
  .meta({
    examples: [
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

export type DepartmentVisitedTag = z.infer<typeof DepartmentVisitedTagSchema>

export const DocumentSchema = z
  .object({
    accountId: z.string(),
    accountName: z.string(),
    carttag: z.string().nullable(),
    checkouttag: z.string().nullable(),
    dataEntityId: z.string(),
    departmentVisitedTag: DepartmentVisitedTagSchema,
    email: z.string(),
    followers: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    rclastsession: z.string(),
    rclastsessiondate: z.string(),
  })
  .meta({
    examples: [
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

export type Document = z.infer<typeof DocumentSchema>

export const DocumentRequestSchema = z
  .record(z.string(), z.string().meta({ description: 'JSON document fields.' }))
  .meta({ description: 'This can be any pure JSON document. Add new _Key-Value_ pairs to test.' })

export type DocumentRequest = z.infer<typeof DocumentRequestSchema>

export const GetversionSchema = z
  .object({ author: z.string(), document: DocumentSchema, id: z.string() })
  .meta({
    examples: [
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

export type Getversion = z.infer<typeof GetversionSchema>

export const ListversionSchema = z.object({
  date: z.string(),
  document: z.object({}).exactOptional(),
  id: z.string(),
})

export type Listversion = z.infer<typeof ListversionSchema>

export const NameSchema = z.object({ type: z.string() }).meta({ examples: [{ type: 'string' }] })

export type Name = z.infer<typeof NameSchema>

export const PropertiesSchema = z
  .object({ name: NameSchema })
  .meta({ examples: [{ name: { type: 'string' } }] })

export type Properties = z.infer<typeof PropertiesSchema>

export const PutindicesRequestSchema = z
  .object({
    fields: z.string().meta({ description: 'Comma-separted fields of the index' }),
    multiple: z
      .boolean()
      .meta({
        description:
          'Determines whether the values need to be unique. If false, values must be unique.',
      }),
    name: z.string().meta({ description: 'Name to identify the index' }),
  })
  .meta({ examples: [{ fields: 'fieldName', multiple: false, name: 'indexName' }] })

export type PutindicesRequest = z.infer<typeof PutindicesRequestSchema>

export const SaveschemabynameRequestSchema = z
  .object({ properties: PropertiesSchema })
  .meta({ examples: [{ properties: { name: { type: 'string' } } }] })

export type SaveschemabynameRequest = z.infer<typeof SaveschemabynameRequestSchema>

export const UsingFieldsAllSchema = z
  .object({
    accountId: z.string(),
    accountName: z.string(),
    dataEntityId: z.string(),
    id: z.string(),
  })
  .meta({
    examples: [
      {
        accountId: '14af940d-9300-4279-9355-61d44c2ff879',
        accountName: 'my-store-name',
        dataEntityId: 'Client',
        id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })

export type UsingFieldsAll = z.infer<typeof UsingFieldsAllSchema>

export const ValidatedocumentbyclustersRequestSchema = z
  .object({ name: z.string(), rule: z.string() })
  .meta({ examples: [{ name: 'male', rule: 'gender=male' }] })

export type ValidatedocumentbyclustersRequest = z.infer<
  typeof ValidatedocumentbyclustersRequestSchema
>

export const CreateUpdateAddressRequestsSchema = z.object({
  addressName: z
    .string()
    .nullable()
    .meta({ description: 'Address name.', examples: ['My house'] })
    .exactOptional(),
  addressType: z
    .string()
    .nullable()
    .meta({
      description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
      examples: ['residential'],
    })
    .exactOptional(),
  city: z
    .string()
    .nullable()
    .meta({ description: 'City of the shipping address.', examples: ['Rio de Janeiro'] })
    .exactOptional(),
  complement: z
    .string()
    .nullable()
    .meta({
      description: 'Complement to the shipping address in case it applies.',
      examples: ['3rd floor'],
    })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({
      description: 'Three letter ISO code of the country of the shipping address.',
      examples: ['BRA'],
    })
    .exactOptional(),
  neighborhood: z
    .string()
    .nullable()
    .meta({ description: 'Neighborhood of the address.', examples: ['Botafogo'] })
    .exactOptional(),
  number: z
    .string()
    .nullable()
    .meta({
      description: 'Number of the building, house or apartment in the shipping address.',
      examples: ['300'],
    })
    .exactOptional(),
  postalCode: z
    .string()
    .nullable()
    .meta({ description: 'Postal Code.', examples: ['12345-000'] })
    .exactOptional(),
  receiverName: z
    .string()
    .nullable()
    .meta({
      description: 'Name of the person who is going to receive the order.',
      examples: ['Clark Kent.'],
    })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({
      description:
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      examples: ['Grey building'],
    })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'State of the shipping address.', examples: ['Rio de Janeiro'] })
    .exactOptional(),
  street: z
    .string()
    .nullable()
    .meta({ description: 'Street of the address.', examples: ['Praia de Botafogo'] })
    .exactOptional(),
  userId: z
    .string()
    .nullable()
    .meta({
      description: 'ID of the customer to whom the address belongs.',
      examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
    })
    .exactOptional(),
})

export type CreateUpdateAddressRequests = z.infer<typeof CreateUpdateAddressRequestsSchema>

export const CreateUpdateProfileRequestsSchema = z.object({
  document: z
    .string()
    .nullable()
    .meta({ description: 'Client document.', examples: ['12345678900'] })
    .exactOptional(),
  documentType: z
    .string()
    .nullable()
    .meta({ description: 'Client document type.', examples: ['CPF'] })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ description: 'Client email address.', examples: ['clark.kent@examplemail.com'] })
    .exactOptional(),
  firstName: z
    .string()
    .nullable()
    .meta({ description: 'Client first name.', examples: ['Clark'] })
    .exactOptional(),
  isCorporate: z
    .boolean()
    .nullable()
    .meta({ description: 'Indicates whether client is corporate.', examples: [false] })
    .exactOptional(),
  isNewsletterOptIn: z
    .boolean()
    .nullable()
    .meta({
      description: 'Indicates whether client otped to receive the store newsletter.',
      examples: [false],
    })
    .exactOptional(),
  lastName: z
    .string()
    .nullable()
    .meta({ description: 'Client last name.', examples: ['Kent'] })
    .exactOptional(),
  localeDefault: z
    .string()
    .nullable()
    .meta({
      description: 'Default locale, used to set store language and currency, for example.',
      examples: ['en-US'],
    })
    .exactOptional(),
  phone: z
    .string()
    .nullable()
    .meta({ description: 'Client telephone number.', examples: ['+12025550195'] })
    .exactOptional(),
})

export type CreateUpdateProfileRequests = z.infer<typeof CreateUpdateProfileRequestsSchema>

export const DocumentResponseSchema = z.object({
  Href: z.string().meta({ description: 'Document reference URL.' }),
  Id: z.string().meta({ description: 'ID of the document that was created or updated.' }),
})

export type DocumentResponse = z.infer<typeof DocumentResponseSchema>

export const AcceptParamsSchema = z.string().meta({ examples: ['application/json'] })
export const ContentTypeParamsSchema = z.string().meta({ examples: ['application/json'] })
export const RESTRangeParamsSchema = z.string().meta({ examples: ['resources=0-10'] })
export const FieldsParamsSchema = z.string().default('email,firstName,document')
export const KeywordParamsSchema = z.string().meta({ examples: ['String to search'] })
export const SchemaParamsSchema = z.string().meta({ examples: ['schema'] })
export const SizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(100)
export const SortParamsSchema = z.string().default('firstName ASC')
export const TokenParamsSchema = z.string().default('{tokenValueExample}')
export const WhereParamsSchema = z.string().meta({ examples: ['firstName is not null.'] })
export const DataEntityNameParamsSchema = z.string().meta({ examples: ['Client'] })
export const IdParamsSchema = z
  .string()
  .meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] })
export const IndexNameParamsSchema = z.string().meta({ examples: ['{{index_name}}'] })
export const SchemaNameParamsSchema = z.string().meta({ examples: ['{{schema}}'] })
export const VersionIdParamsSchema = z.string().default('123456789abc')

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiDataentitiesAddressDocumentsHandler = defineHandler({
  query: z.object({
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: CreateUpdateAddressRequestsSchema,
  response: DocumentResponseSchema,
})

export const deleteApiDataentitiesAddressDocumentsIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: DocumentResponseSchema,
})

export const patchApiDataentitiesAddressDocumentsIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  query: z.object({
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: CreateUpdateAddressRequestsSchema,
  response: DocumentResponseSchema,
})

export const postApiDataentitiesClientDocumentsHandler = defineHandler({
  query: z.object({
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: CreateUpdateProfileRequestsSchema,
  response: DocumentResponseSchema,
})

export const deleteApiDataentitiesClientDocumentsIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: DocumentResponseSchema,
})

export const patchApiDataentitiesClientDocumentsIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  query: z.object({
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: CreateUpdateProfileRequestsSchema,
  response: DocumentResponseSchema,
})

export const postApiDataentitiesDataEntityNameDocumentsHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  query: z.object({
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const patchApiDataentitiesDataEntityNameDocumentsHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  query: z.object({
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const getApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: UsingFieldsAllSchema,
})

export const putApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  query: z.object({
    _where: z
      .string()
      .meta({ examples: ['firstName is not null.'] })
      .exactOptional(),
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({ accept: z.string().meta({ examples: ['application/json'] }) }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const deleteApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const patchApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  query: z.object({
    _where: z
      .string()
      .meta({ examples: ['firstName is not null.'] })
      .exactOptional(),
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
  }),
  header: z.object({ accept: z.string().meta({ examples: ['application/json'] }) }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const postApiDataentitiesDataEntityNameDocumentsIdClustersHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  header: z.object({ accept: z.string().meta({ examples: ['application/json'] }) }),
  json: z
    .string()
    .default(
      '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
    ),
})

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
  }),
  query: z.object({
    load: z.stringbool().default(true).exactOptional(),
    fields: z.string().default('id,dataEntityId,isNewsletterOptIn,createdBy').exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.array(ListversionSchema),
})

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    versionId: z.string().default('123456789abc'),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: GetversionSchema,
})

export const putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    id: z.string().meta({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    versionId: z.string().default('{{versionId}}'),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: DocumentResponseSchema,
})

export const getApiDataentitiesDataEntityNameIndicesHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const putApiDataentitiesDataEntityNameIndicesHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  json: PutindicesRequestSchema,
})

export const getApiDataentitiesDataEntityNameIndicesIndexNameHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    index_name: z.string().meta({ examples: ['{{index_name}}'] }),
  }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const deleteApiDataentitiesDataEntityNameIndicesIndexNameHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    index_name: z.string().meta({ examples: ['{{index_name}}'] }),
  }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const getApiDataentitiesDataEntityNameSchemasHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const getApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    schemaName: z.string().meta({ examples: ['{{schema}}'] }),
  }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const putApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    schemaName: z.string().meta({ examples: ['{{schema}}'] }),
  }),
  json: SaveschemabynameRequestSchema,
})

export const deleteApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: z.object({
    dataEntityName: z.string().meta({ examples: ['Client'] }),
    schemaName: z.string().meta({ examples: ['{{schema}}'] }),
  }),
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
})

export const getApiDataentitiesDataEntityNameScrollHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  query: z.object({
    _token: z.string().default('{tokenValueExample}').exactOptional(),
    _fields: z.string().default('email,firstName,document').exactOptional(),
    _where: z
      .string()
      .meta({ examples: ['firstName is not null.'] })
      .exactOptional(),
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
    _keyword: z
      .string()
      .meta({ examples: ['String to search'] })
      .exactOptional(),
    _sort: z.string().default('firstName ASC').exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'rest-range': z.string().meta({ examples: ['resources=0-10'] }),
  }),
})

export const getApiDataentitiesDataEntityNameSearchHandler = defineHandler({
  param: z.object({ dataEntityName: z.string().meta({ examples: ['Client'] }) }),
  query: z.object({
    _fields: z.string().default('email,firstName,document').exactOptional(),
    _where: z
      .string()
      .meta({ examples: ['firstName is not null.'] })
      .exactOptional(),
    _schema: z
      .string()
      .meta({ examples: ['schema'] })
      .exactOptional(),
    _keyword: z
      .string()
      .meta({ examples: ['String to search'] })
      .exactOptional(),
    _sort: z.string().default('firstName ASC').exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'rest-range': z.string().meta({ examples: ['resources=0-10'] }),
  }),
})
