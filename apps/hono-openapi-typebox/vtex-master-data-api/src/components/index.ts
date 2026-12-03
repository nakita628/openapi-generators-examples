import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArEVentilaOSchema = Type.Object(
  { Date: Type.String(), Point: Type.Integer(), Until: Type.String() },
  {
    ref: 'ArEVentilaO',
    examples: [
      { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
    ],
  },
)

export type ArEVentilaO = Static<typeof ArEVentilaOSchema>

export const DEPRECATEDDocumentRequestSchema = Type.Object(
  { field: Type.Optional(Type.String({ description: 'This can be any JSON document field.' })) },
  { ref: 'DEPRECATED_DocumentRequest', description: 'This can be any pure JSON document.' },
)

export type DEPRECATEDDocumentRequest = Static<typeof DEPRECATEDDocumentRequestSchema>

export const ScoresSchema = Type.Object(
  { 'Ar e Ventilação': Type.Array(ArEVentilaOSchema, { description: '' }) },
  {
    ref: 'Scores',
    examples: [
      {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    ],
  },
)

export type Scores = Static<typeof ScoresSchema>

export const DepartmentVisitedTagSchema = Type.Object(
  { DisplayValue: Type.String(), Scores: ScoresSchema },
  {
    ref: 'DepartmentVisitedTag',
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
  },
)

export type DepartmentVisitedTag = Static<typeof DepartmentVisitedTagSchema>

export const DocumentSchema = Type.Object(
  {
    accountId: Type.String(),
    accountName: Type.String(),
    carttag: Type.Union([Type.String(), Type.Null()]),
    checkouttag: Type.Union([Type.String(), Type.Null()]),
    dataEntityId: Type.String(),
    departmentVisitedTag: DepartmentVisitedTagSchema,
    email: Type.String(),
    followers: Type.Array(Type.String(), { description: '' }),
    id: Type.String(),
    rclastsession: Type.String(),
    rclastsessiondate: Type.String(),
  },
  {
    ref: 'Document',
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
  },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentRequestSchema = Type.Record(
  Type.String(),
  Type.String({ description: 'JSON document fields.' }),
  {
    ref: 'DocumentRequest',
    description: 'This can be any pure JSON document. Add new _Key-Value_ pairs to test.',
  },
)

export type DocumentRequest = Static<typeof DocumentRequestSchema>

export const GetversionSchema = Type.Object(
  { author: Type.String(), document: DocumentSchema, id: Type.String() },
  {
    ref: 'Getversion',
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
  },
)

export type Getversion = Static<typeof GetversionSchema>

export const ListversionSchema = Type.Object(
  { date: Type.String(), document: Type.Optional(Type.Object({})), id: Type.String() },
  { ref: 'Listversion' },
)

export type Listversion = Static<typeof ListversionSchema>

export const NameSchema = Type.Object(
  { type: Type.String() },
  { ref: 'Name', examples: [{ type: 'string' }] },
)

export type Name = Static<typeof NameSchema>

export const PropertiesSchema = Type.Object(
  { name: NameSchema },
  { ref: 'Properties', examples: [{ name: { type: 'string' } }] },
)

export type Properties = Static<typeof PropertiesSchema>

export const PutindicesRequestSchema = Type.Object(
  {
    fields: Type.String({ description: 'Comma-separted fields of the index' }),
    multiple: Type.Boolean({
      description:
        'Determines whether the values need to be unique. If false, values must be unique.',
    }),
    name: Type.String({ description: 'Name to identify the index' }),
  },
  {
    ref: 'PutindicesRequest',
    examples: [{ fields: 'fieldName', multiple: false, name: 'indexName' }],
  },
)

export type PutindicesRequest = Static<typeof PutindicesRequestSchema>

export const SaveschemabynameRequestSchema = Type.Object(
  { properties: PropertiesSchema },
  { ref: 'SaveschemabynameRequest', examples: [{ properties: { name: { type: 'string' } } }] },
)

export type SaveschemabynameRequest = Static<typeof SaveschemabynameRequestSchema>

export const UsingFieldsAllSchema = Type.Object(
  {
    accountId: Type.String(),
    accountName: Type.String(),
    dataEntityId: Type.String(),
    id: Type.String(),
  },
  {
    ref: 'Using_fields_all',
    examples: [
      {
        accountId: '14af940d-9300-4279-9355-61d44c2ff879',
        accountName: 'my-store-name',
        dataEntityId: 'Client',
        id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  },
)

export type UsingFieldsAll = Static<typeof UsingFieldsAllSchema>

export const ValidatedocumentbyclustersRequestSchema = Type.Object(
  { name: Type.String(), rule: Type.String() },
  { ref: 'ValidatedocumentbyclustersRequest', examples: [{ name: 'male', rule: 'gender=male' }] },
)

export type ValidatedocumentbyclustersRequest = Static<
  typeof ValidatedocumentbyclustersRequestSchema
>

export const CreateUpdateAddressRequestsSchema = Type.Object(
  {
    addressName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Address name.', examples: ['My house'] }),
        Type.Null(),
      ]),
    ),
    addressType: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
          examples: ['residential'],
        }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'City of the shipping address.', examples: ['Rio de Janeiro'] }),
        Type.Null(),
      ]),
    ),
    complement: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Complement to the shipping address in case it applies.',
          examples: ['3rd floor'],
        }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Three letter ISO code of the country of the shipping address.',
          examples: ['BRA'],
        }),
        Type.Null(),
      ]),
    ),
    neighborhood: Type.Optional(
      Type.Union([
        Type.String({ description: 'Neighborhood of the address.', examples: ['Botafogo'] }),
        Type.Null(),
      ]),
    ),
    number: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Number of the building, house or apartment in the shipping address.',
          examples: ['300'],
        }),
        Type.Null(),
      ]),
    ),
    postalCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Postal Code.', examples: ['12345-000'] }),
        Type.Null(),
      ]),
    ),
    receiverName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Name of the person who is going to receive the order.',
          examples: ['Clark Kent.'],
        }),
        Type.Null(),
      ]),
    ),
    reference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          examples: ['Grey building'],
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          description: 'State of the shipping address.',
          examples: ['Rio de Janeiro'],
        }),
        Type.Null(),
      ]),
    ),
    street: Type.Optional(
      Type.Union([
        Type.String({ description: 'Street of the address.', examples: ['Praia de Botafogo'] }),
        Type.Null(),
      ]),
    ),
    userId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'ID of the customer to whom the address belongs.',
          examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'createUpdateAddressRequests' },
)

export type CreateUpdateAddressRequests = Static<typeof CreateUpdateAddressRequestsSchema>

export const CreateUpdateProfileRequestsSchema = Type.Object(
  {
    document: Type.Optional(
      Type.Union([
        Type.String({ description: 'Client document.', examples: ['12345678900'] }),
        Type.Null(),
      ]),
    ),
    documentType: Type.Optional(
      Type.Union([
        Type.String({ description: 'Client document type.', examples: ['CPF'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Client email address.',
          examples: ['clark.kent@examplemail.com'],
        }),
        Type.Null(),
      ]),
    ),
    firstName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Client first name.', examples: ['Clark'] }),
        Type.Null(),
      ]),
    ),
    isCorporate: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates whether client is corporate.', examples: [false] }),
        Type.Null(),
      ]),
    ),
    isNewsletterOptIn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Indicates whether client otped to receive the store newsletter.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    lastName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Client last name.', examples: ['Kent'] }),
        Type.Null(),
      ]),
    ),
    localeDefault: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Default locale, used to set store language and currency, for example.',
          examples: ['en-US'],
        }),
        Type.Null(),
      ]),
    ),
    phone: Type.Optional(
      Type.Union([
        Type.String({ description: 'Client telephone number.', examples: ['+12025550195'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'createUpdateProfileRequests' },
)

export type CreateUpdateProfileRequests = Static<typeof CreateUpdateProfileRequestsSchema>

export const DocumentResponseSchema = Type.Object(
  {
    Href: Type.String({ description: 'Document reference URL.' }),
    Id: Type.String({ description: 'ID of the document that was created or updated.' }),
  },
  { ref: 'documentResponse' },
)

export type DocumentResponse = Static<typeof DocumentResponseSchema>

export const AcceptParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json'] })),
)
export const ContentTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['application/json'] })),
)
export const RESTRangeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['resources=0-10'] })),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'email,firstName,document' }))),
)
export const KeywordParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['String to search'] })),
)
export const SchemaParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['schema'] })),
)
export const SizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const SortParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'firstName ASC' }))),
)
export const TokenParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '{tokenValueExample}' }))),
)
export const WhereParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['firstName is not null.'] })),
)
export const DataEntityNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Client'] })),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'] })),
)
export const IndexNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['{{index_name}}'] })),
)
export const SchemaNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['{{schema}}'] })),
)
export const VersionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '123456789abc' }))),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
