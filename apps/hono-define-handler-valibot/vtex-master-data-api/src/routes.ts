import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArEVentilaOSchema = v.pipe(
  v.object({
    Date: v.string(),
    Point: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Until: v.string(),
  }),
  v.metadata({
    examples: [
      { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
    ],
  }),
)

export type ArEVentilaO = v.InferOutput<typeof ArEVentilaOSchema>

export const DEPRECATEDDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({ field: v.pipe(v.string(), v.description('This can be any JSON document field.')) }),
  ),
  v.description('This can be any pure JSON document.'),
)

export type DEPRECATEDDocumentRequest = v.InferOutput<typeof DEPRECATEDDocumentRequestSchema>

export const ScoresSchema = v.pipe(
  v.object({ 'Ar e Ventilação': v.pipe(v.array(ArEVentilaOSchema), v.description('')) }),
  v.metadata({
    examples: [
      {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    ],
  }),
)

export type Scores = v.InferOutput<typeof ScoresSchema>

export const DepartmentVisitedTagSchema = v.pipe(
  v.object({ DisplayValue: v.string(), Scores: ScoresSchema }),
  v.metadata({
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
  }),
)

export type DepartmentVisitedTag = v.InferOutput<typeof DepartmentVisitedTagSchema>

export const DocumentSchema = v.pipe(
  v.object({
    accountId: v.string(),
    accountName: v.string(),
    carttag: v.nullable(v.string()),
    checkouttag: v.nullable(v.string()),
    dataEntityId: v.string(),
    departmentVisitedTag: DepartmentVisitedTagSchema,
    email: v.string(),
    followers: v.pipe(v.array(v.string()), v.description('')),
    id: v.string(),
    rclastsession: v.string(),
    rclastsessiondate: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentRequestSchema = v.pipe(
  v.record(v.string(), v.pipe(v.string(), v.description('JSON document fields.'))),
  v.description('This can be any pure JSON document. Add new _Key-Value_ pairs to test.'),
)

export type DocumentRequest = v.InferOutput<typeof DocumentRequestSchema>

export const GetversionSchema = v.pipe(
  v.object({ author: v.string(), document: DocumentSchema, id: v.string() }),
  v.metadata({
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
  }),
)

export type Getversion = v.InferOutput<typeof GetversionSchema>

export const ListversionSchema = v.object({
  date: v.string(),
  document: v.optional(v.object({})),
  id: v.string(),
})

export type Listversion = v.InferOutput<typeof ListversionSchema>

export const NameSchema = v.pipe(
  v.object({ type: v.string() }),
  v.metadata({ examples: [{ type: 'string' }] }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PropertiesSchema = v.pipe(
  v.object({ name: NameSchema }),
  v.metadata({ examples: [{ name: { type: 'string' } }] }),
)

export type Properties = v.InferOutput<typeof PropertiesSchema>

export const PutindicesRequestSchema = v.pipe(
  v.object({
    fields: v.pipe(v.string(), v.description('Comma-separted fields of the index')),
    multiple: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether the values need to be unique. If false, values must be unique.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name to identify the index')),
  }),
  v.metadata({ examples: [{ fields: 'fieldName', multiple: false, name: 'indexName' }] }),
)

export type PutindicesRequest = v.InferOutput<typeof PutindicesRequestSchema>

export const SaveschemabynameRequestSchema = v.pipe(
  v.object({ properties: PropertiesSchema }),
  v.metadata({ examples: [{ properties: { name: { type: 'string' } } }] }),
)

export type SaveschemabynameRequest = v.InferOutput<typeof SaveschemabynameRequestSchema>

export const UsingFieldsAllSchema = v.pipe(
  v.object({
    accountId: v.string(),
    accountName: v.string(),
    dataEntityId: v.string(),
    id: v.string(),
  }),
  v.metadata({
    examples: [
      {
        accountId: '14af940d-9300-4279-9355-61d44c2ff879',
        accountName: 'my-store-name',
        dataEntityId: 'Client',
        id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  }),
)

export type UsingFieldsAll = v.InferOutput<typeof UsingFieldsAllSchema>

export const ValidatedocumentbyclustersRequestSchema = v.pipe(
  v.object({ name: v.string(), rule: v.string() }),
  v.metadata({ examples: [{ name: 'male', rule: 'gender=male' }] }),
)

export type ValidatedocumentbyclustersRequest = v.InferOutput<
  typeof ValidatedocumentbyclustersRequestSchema
>

export const CreateUpdateAddressRequestsSchema = v.partial(
  v.object({
    addressName: v.pipe(
      v.nullable(v.string()),
      v.description('Address name.'),
      v.metadata({ examples: ['My house'] }),
    ),
    addressType: v.pipe(
      v.nullable(v.string()),
      v.description('Type of address. For example, `Residential` or `Pickup`, among others.'),
      v.metadata({ examples: ['residential'] }),
    ),
    city: v.pipe(
      v.nullable(v.string()),
      v.description('City of the shipping address.'),
      v.metadata({ examples: ['Rio de Janeiro'] }),
    ),
    complement: v.pipe(
      v.nullable(v.string()),
      v.description('Complement to the shipping address in case it applies.'),
      v.metadata({ examples: ['3rd floor'] }),
    ),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('Three letter ISO code of the country of the shipping address.'),
      v.metadata({ examples: ['BRA'] }),
    ),
    neighborhood: v.pipe(
      v.nullable(v.string()),
      v.description('Neighborhood of the address.'),
      v.metadata({ examples: ['Botafogo'] }),
    ),
    number: v.pipe(
      v.nullable(v.string()),
      v.description('Number of the building, house or apartment in the shipping address.'),
      v.metadata({ examples: ['300'] }),
    ),
    postalCode: v.pipe(
      v.nullable(v.string()),
      v.description('Postal Code.'),
      v.metadata({ examples: ['12345-000'] }),
    ),
    receiverName: v.pipe(
      v.nullable(v.string()),
      v.description('Name of the person who is going to receive the order.'),
      v.metadata({ examples: ['Clark Kent.'] }),
    ),
    reference: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      ),
      v.metadata({ examples: ['Grey building'] }),
    ),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('State of the shipping address.'),
      v.metadata({ examples: ['Rio de Janeiro'] }),
    ),
    street: v.pipe(
      v.nullable(v.string()),
      v.description('Street of the address.'),
      v.metadata({ examples: ['Praia de Botafogo'] }),
    ),
    userId: v.pipe(
      v.nullable(v.string()),
      v.description('ID of the customer to whom the address belongs.'),
      v.metadata({ examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'] }),
    ),
  }),
)

export type CreateUpdateAddressRequests = v.InferOutput<typeof CreateUpdateAddressRequestsSchema>

export const CreateUpdateProfileRequestsSchema = v.partial(
  v.object({
    document: v.pipe(
      v.nullable(v.string()),
      v.description('Client document.'),
      v.metadata({ examples: ['12345678900'] }),
    ),
    documentType: v.pipe(
      v.nullable(v.string()),
      v.description('Client document type.'),
      v.metadata({ examples: ['CPF'] }),
    ),
    email: v.pipe(
      v.nullable(v.string()),
      v.description('Client email address.'),
      v.metadata({ examples: ['clark.kent@examplemail.com'] }),
    ),
    firstName: v.pipe(
      v.nullable(v.string()),
      v.description('Client first name.'),
      v.metadata({ examples: ['Clark'] }),
    ),
    isCorporate: v.pipe(
      v.nullable(v.boolean()),
      v.description('Indicates whether client is corporate.'),
      v.metadata({ examples: [false] }),
    ),
    isNewsletterOptIn: v.pipe(
      v.nullable(v.boolean()),
      v.description('Indicates whether client otped to receive the store newsletter.'),
      v.metadata({ examples: [false] }),
    ),
    lastName: v.pipe(
      v.nullable(v.string()),
      v.description('Client last name.'),
      v.metadata({ examples: ['Kent'] }),
    ),
    localeDefault: v.pipe(
      v.nullable(v.string()),
      v.description('Default locale, used to set store language and currency, for example.'),
      v.metadata({ examples: ['en-US'] }),
    ),
    phone: v.pipe(
      v.nullable(v.string()),
      v.description('Client telephone number.'),
      v.metadata({ examples: ['+12025550195'] }),
    ),
  }),
)

export type CreateUpdateProfileRequests = v.InferOutput<typeof CreateUpdateProfileRequestsSchema>

export const DocumentResponseSchema = v.object({
  Href: v.pipe(v.string(), v.description('Document reference URL.')),
  Id: v.pipe(v.string(), v.description('ID of the document that was created or updated.')),
})

export type DocumentResponse = v.InferOutput<typeof DocumentResponseSchema>

export const AcceptParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['application/json'] }))
export const ContentTypeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['application/json'] }),
)
export const RESTRangeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['resources=0-10'] }),
)
export const FieldsParamsSchema = v.optional(v.string(), 'email,firstName,document')
export const KeywordParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['String to search'] }),
)
export const SchemaParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['schema'] }))
export const SizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const SortParamsSchema = v.optional(v.string(), 'firstName ASC')
export const TokenParamsSchema = v.optional(v.string(), '{tokenValueExample}')
export const WhereParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['firstName is not null.'] }),
)
export const DataEntityNameParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['Client'] }))
export const IdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
)
export const IndexNameParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['{{index_name}}'] }),
)
export const SchemaNameParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] }))
export const VersionIdParamsSchema = v.optional(v.string(), '123456789abc')

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiDataentitiesAddressDocumentsHandler = defineHandler({
  query: v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: CreateUpdateAddressRequestsSchema,
  response: DocumentResponseSchema,
})

export const deleteApiDataentitiesAddressDocumentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: DocumentResponseSchema,
})

export const patchApiDataentitiesAddressDocumentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  query: v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: CreateUpdateAddressRequestsSchema,
  response: DocumentResponseSchema,
})

export const postApiDataentitiesClientDocumentsHandler = defineHandler({
  query: v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: CreateUpdateProfileRequestsSchema,
  response: DocumentResponseSchema,
})

export const deleteApiDataentitiesClientDocumentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: DocumentResponseSchema,
})

export const patchApiDataentitiesClientDocumentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  query: v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: CreateUpdateProfileRequestsSchema,
  response: DocumentResponseSchema,
})

export const postApiDataentitiesDataEntityNameDocumentsHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  query: v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const patchApiDataentitiesDataEntityNameDocumentsHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  query: v.partial(v.object({ _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })) })),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const getApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: UsingFieldsAllSchema,
})

export const putApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  query: v.partial(
    v.object({
      _where: v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
      _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })),
    }),
  ),
  header: v.object({ accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })) }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const deleteApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const patchApiDataentitiesDataEntityNameDocumentsIdHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  query: v.partial(
    v.object({
      _where: v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] })),
      _schema: v.pipe(v.string(), v.metadata({ examples: ['schema'] })),
    }),
  ),
  header: v.object({ accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })) }),
  json: DocumentRequestSchema,
  response: DocumentResponseSchema,
})

export const postApiDataentitiesDataEntityNameDocumentsIdClustersHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  header: v.object({ accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })) }),
  json: v.optional(
    v.string(),
    '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
  ),
})

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
  }),
  query: v.object({
    load: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    fields: v.optional(v.string(), 'id,dataEntityId,isNewsletterOptIn,createdBy'),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.array(ListversionSchema),
})

export const getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
    versionId: v.optional(v.string(), '123456789abc'),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: GetversionSchema,
})

export const putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    id: v.pipe(
      v.string(),
      v.metadata({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] }),
    ),
    versionId: v.optional(v.string(), '{{versionId}}'),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: DocumentResponseSchema,
})

export const getApiDataentitiesDataEntityNameIndicesHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const putApiDataentitiesDataEntityNameIndicesHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  json: PutindicesRequestSchema,
})

export const getApiDataentitiesDataEntityNameIndicesIndexNameHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    index_name: v.pipe(v.string(), v.metadata({ examples: ['{{index_name}}'] })),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const deleteApiDataentitiesDataEntityNameIndicesIndexNameHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    index_name: v.pipe(v.string(), v.metadata({ examples: ['{{index_name}}'] })),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getApiDataentitiesDataEntityNameSchemasHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const putApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
  }),
  json: SaveschemabynameRequestSchema,
})

export const deleteApiDataentitiesDataEntityNameSchemasSchemaNameHandler = defineHandler({
  param: v.object({
    dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })),
    schemaName: v.pipe(v.string(), v.metadata({ examples: ['{{schema}}'] })),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getApiDataentitiesDataEntityNameScrollHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  query: v.object({
    _token: v.optional(v.string(), '{tokenValueExample}'),
    _fields: v.optional(v.string(), 'email,firstName,document'),
    _where: v.optional(v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] }))),
    _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
    _keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['String to search'] }))),
    _sort: v.optional(v.string(), 'firstName ASC'),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'rest-range': v.pipe(v.string(), v.metadata({ examples: ['resources=0-10'] })),
  }),
})

export const getApiDataentitiesDataEntityNameSearchHandler = defineHandler({
  param: v.object({ dataEntityName: v.pipe(v.string(), v.metadata({ examples: ['Client'] })) }),
  query: v.object({
    _fields: v.optional(v.string(), 'email,firstName,document'),
    _where: v.optional(v.pipe(v.string(), v.metadata({ examples: ['firstName is not null.'] }))),
    _schema: v.optional(v.pipe(v.string(), v.metadata({ examples: ['schema'] }))),
    _keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['String to search'] }))),
    _sort: v.optional(v.string(), 'firstName ASC'),
  }),
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'rest-range': v.pipe(v.string(), v.metadata({ examples: ['resources=0-10'] })),
  }),
})
