import { t } from 'elysia'

export const ArEVentilaOSchema = t.Object(
  {
    Date: t.String(),
    Point: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Until: t.String(),
  },
  {
    example: {
      Date: '2016-10-18T16:53:31.0842607Z',
      Point: 1,
      Until: '2017-04-16T16:53:31.0842607Z',
    },
    title: 'ArEVentilaO',
  },
)

export const DEPRECATEDDocumentRequestSchema = t.Object(
  { field: t.Optional(t.String({ description: 'This can be any JSON document field.' })) },
  { description: 'This can be any pure JSON document.' },
)

export const ScoresSchema = t.Object(
  { 'Ar e Ventilação': t.Array(ArEVentilaOSchema, { description: '' }) },
  {
    example: {
      'Ar e Ventilação': [
        { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
      ],
    },
    title: 'Scores',
  },
)

export const DepartmentVisitedTagSchema = t.Object(
  { DisplayValue: t.String(), Scores: ScoresSchema },
  {
    example: {
      DisplayValue: 'Ar e Ventilação',
      Scores: {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    },
    title: 'DepartmentVisitedTag',
  },
)

export const DocumentSchema = t.Object(
  {
    accountId: t.String(),
    accountName: t.String(),
    carttag: t.Union([t.String(), t.Null()]),
    checkouttag: t.Union([t.String(), t.Null()]),
    dataEntityId: t.String(),
    departmentVisitedTag: DepartmentVisitedTagSchema,
    email: t.String(),
    followers: t.Array(t.String(), { description: '' }),
    id: t.String(),
    rclastsession: t.String(),
    rclastsessiondate: t.String(),
  },
  {
    example: {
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
    title: 'Document',
  },
)

export const DocumentRequestSchema = t.Record(
  t.String(),
  t.String({ description: 'JSON document fields.' }),
  {
    title: 'DocumentRequest',
    description: 'This can be any pure JSON document. Add new _Key-Value_ pairs to test.',
  },
)

export const GetversionSchema = t.Object(
  { author: t.String(), document: DocumentSchema, id: t.String() },
  {
    example: {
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
    title: 'Getversion',
  },
)

export const ListversionSchema = t.Object(
  { date: t.String(), document: t.Optional(t.Object({})), id: t.String() },
  { title: 'Listversion' },
)

export const NameSchema = t.Object(
  { type: t.String() },
  { example: { type: 'string' }, title: 'Name' },
)

export const PropertiesSchema = t.Object(
  { name: NameSchema },
  { example: { name: { type: 'string' } }, title: 'Properties' },
)

export const PutindicesRequestSchema = t.Object(
  {
    fields: t.String({ description: 'Comma-separted fields of the index' }),
    multiple: t.Boolean({
      description:
        'Determines whether the values need to be unique. If false, values must be unique.',
    }),
    name: t.String({ description: 'Name to identify the index' }),
  },
  {
    example: { fields: 'fieldName', multiple: false, name: 'indexName' },
    title: 'PutindicesRequest',
  },
)

export const SaveschemabynameRequestSchema = t.Object(
  { properties: PropertiesSchema },
  { example: { properties: { name: { type: 'string' } } }, title: 'SaveschemabynameRequest' },
)

export const UsingFieldsAllSchema = t.Object(
  { accountId: t.String(), accountName: t.String(), dataEntityId: t.String(), id: t.String() },
  {
    example: {
      accountId: '14af940d-9300-4279-9355-61d44c2ff879',
      accountName: 'my-store-name',
      dataEntityId: 'Client',
      id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
    },
    title: 'Using_fields=_all',
  },
)

export const ValidatedocumentbyclustersRequestSchema = t.Object(
  { name: t.String(), rule: t.String() },
  { example: { name: 'male', rule: 'gender=male' }, title: 'ValidatedocumentbyclustersRequest' },
)

export const CreateUpdateAddressRequestsSchema = t.Object({
  addressName: t.Optional(
    t.Union([t.String({ example: 'My house', description: 'Address name.' }), t.Null()]),
  ),
  addressType: t.Optional(
    t.Union([
      t.String({
        example: 'residential',
        description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
      }),
      t.Null(),
    ]),
  ),
  city: t.Optional(
    t.Union([
      t.String({ example: 'Rio de Janeiro', description: 'City of the shipping address.' }),
      t.Null(),
    ]),
  ),
  complement: t.Optional(
    t.Union([
      t.String({
        example: '3rd floor',
        description: 'Complement to the shipping address in case it applies.',
      }),
      t.Null(),
    ]),
  ),
  country: t.Optional(
    t.Union([
      t.String({
        example: 'BRA',
        description: 'Three letter ISO code of the country of the shipping address.',
      }),
      t.Null(),
    ]),
  ),
  neighborhood: t.Optional(
    t.Union([
      t.String({ example: 'Botafogo', description: 'Neighborhood of the address.' }),
      t.Null(),
    ]),
  ),
  number: t.Optional(
    t.Union([
      t.String({
        example: '300',
        description: 'Number of the building, house or apartment in the shipping address.',
      }),
      t.Null(),
    ]),
  ),
  postalCode: t.Optional(
    t.Union([t.String({ example: '12345-000', description: 'Postal Code.' }), t.Null()]),
  ),
  receiverName: t.Optional(
    t.Union([
      t.String({
        example: 'Clark Kent.',
        description: 'Name of the person who is going to receive the order.',
      }),
      t.Null(),
    ]),
  ),
  reference: t.Optional(
    t.Union([
      t.String({
        example: 'Grey building',
        description:
          'Complement that might help locate the shipping address more precisely in case of delivery.',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({ example: 'Rio de Janeiro', description: 'State of the shipping address.' }),
      t.Null(),
    ]),
  ),
  street: t.Optional(
    t.Union([
      t.String({ example: 'Praia de Botafogo', description: 'Street of the address.' }),
      t.Null(),
    ]),
  ),
  userId: t.Optional(
    t.Union([
      t.String({
        example: '7e03m794-a33a-11e9-84rt6-0adfa64s5a8e',
        description: 'ID of the customer to whom the address belongs.',
      }),
      t.Null(),
    ]),
  ),
})

export const CreateUpdateProfileRequestsSchema = t.Object({
  document: t.Optional(
    t.Union([t.String({ example: '12345678900', description: 'Client document.' }), t.Null()]),
  ),
  documentType: t.Optional(
    t.Union([t.String({ example: 'CPF', description: 'Client document type.' }), t.Null()]),
  ),
  email: t.Optional(
    t.Union([
      t.String({ example: 'clark.kent@examplemail.com', description: 'Client email address.' }),
      t.Null(),
    ]),
  ),
  firstName: t.Optional(
    t.Union([t.String({ example: 'Clark', description: 'Client first name.' }), t.Null()]),
  ),
  isCorporate: t.Optional(
    t.Union([
      t.Boolean({ example: false, description: 'Indicates whether client is corporate.' }),
      t.Null(),
    ]),
  ),
  isNewsletterOptIn: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description: 'Indicates whether client otped to receive the store newsletter.',
      }),
      t.Null(),
    ]),
  ),
  lastName: t.Optional(
    t.Union([t.String({ example: 'Kent', description: 'Client last name.' }), t.Null()]),
  ),
  localeDefault: t.Optional(
    t.Union([
      t.String({
        example: 'en-US',
        description: 'Default locale, used to set store language and currency, for example.',
      }),
      t.Null(),
    ]),
  ),
  phone: t.Optional(
    t.Union([
      t.String({ example: '+12025550195', description: 'Client telephone number.' }),
      t.Null(),
    ]),
  ),
})

export const DocumentResponseSchema = t.Object({
  Href: t.String({ description: 'Document reference URL.' }),
  Id: t.String({ description: 'ID of the document that was created or updated.' }),
})
