import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArEVentilaOSchema = Schema.Struct({
  Date: Schema.String,
  Point: Schema.Number.check(Schema.isInt32()),
  Until: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
  ],
})

export type ArEVentilaO = Schema.Schema.Type<typeof ArEVentilaOSchema>

export const CreatenewdocumentSchema = Schema.Struct({
  Href: Schema.String,
  Id: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
      Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
    },
  ],
})

export type Createnewdocument = Schema.Schema.Type<typeof CreatenewdocumentSchema>

export const CreatenewdocumentRequestSchema = Schema.Struct({
  Boolean: Schema.Boolean,
  Currency: Schema.Number,
  Date: Schema.String,
  Date_Time: Schema.String,
  Decimal: Schema.Number,
  Email: Schema.String,
  Integer: Schema.Number.check(Schema.isInt32()),
  Long: Schema.Number.check(Schema.isInt32()),
  Percent: Schema.Number,
  Relationship: Schema.String,
  Text: Schema.String,
  Time: Schema.String,
  URL: Schema.String,
  Varchar10: Schema.String,
  Varchar100: Schema.String,
  Varchar50: Schema.String,
  Varchar750: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      Boolean: true,
      Currency: 2.5,
      Date: '1992-11-17',
      Date_Time: '2016-09-14T19:21:01.3163733Z',
      Decimal: 2.5,
      Email: 'meu@email.com',
      Integer: 1000000,
      Long: 1000000000,
      Percent: 85.42,
      Relationship: '5eb31afb-7ab0-11e6-94b4-0a44686e393f',
      Text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      Time: '23:50',
      URL: 'http://www.vtex.com',
      Varchar10: 'Lorem ipsu',
      Varchar100: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      Varchar50: 'Lorem ipsum dolor sit amet, consectetur adipiscing',
      Varchar750: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    },
  ],
})

export type CreatenewdocumentRequest = Schema.Schema.Type<typeof CreatenewdocumentRequestSchema>

export const CreateorupdateentiredocumentRequestSchema = Schema.Struct({
  Boolean: Schema.Boolean,
  Currency: Schema.Number,
  Date: Schema.String,
  Date_Time: Schema.String,
  Decimal: Schema.Number,
  Email: Schema.String,
  Integer: Schema.Number.check(Schema.isInt32()),
  Long: Schema.Number.check(Schema.isInt32()),
  Percent: Schema.Number,
  Relationship: Schema.String,
  Text: Schema.String,
  Time: Schema.String,
  URL: Schema.String,
  Varchar10: Schema.String,
  Varchar100: Schema.String,
  Varchar50: Schema.String,
  Varchar750: Schema.String,
  id: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      Boolean: true,
      Currency: 2.5,
      Date: '1992-11-17',
      Date_Time: '2016-09-14T19:21:01.3163733Z',
      Decimal: 2.5,
      Email: 'meu@email.com',
      Integer: 1000000,
      Long: 1000000000,
      Percent: 85.42,
      Relationship: '5eb31afb-7ab0-11e6-94b4-0a44686e393f',
      Text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.... ',
      Time: '23:50',
      URL: 'http://www.vtex.com',
      Varchar10: 'Lorem ipsu',
      Varchar100: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      Varchar50: 'Lorem ipsum dolor sit amet, consectetur adipiscing',
      Varchar750: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e',
    },
  ],
})

export type CreateorupdateentiredocumentRequest = Schema.Schema.Type<
  typeof CreateorupdateentiredocumentRequestSchema
>

export const CreateorupdatepartialdocumentRequestSchema = Schema.Struct({
  Boolean: Schema.Boolean,
  id: Schema.String,
}).annotate({ jsonSchemaExamples: [{ Boolean: true, id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e' }] })

export type CreateorupdatepartialdocumentRequest = Schema.Schema.Type<
  typeof CreateorupdatepartialdocumentRequestSchema
>

export const DeletescorebyfieldRequestSchema = Schema.Struct({ key: Schema.String }).annotate({
  jsonSchemaExamples: [{ key: 'first key' }],
})

export type DeletescorebyfieldRequest = Schema.Schema.Type<typeof DeletescorebyfieldRequestSchema>

export const ScoresSchema = Schema.Struct({
  'Ar e Ventilação': Schema.Array(ArEVentilaOSchema).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
      'Ar e Ventilação': [
        { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
      ],
    },
  ],
})

export type Scores = Schema.Schema.Type<typeof ScoresSchema>

export const DepartmentVisitedTagSchema = Schema.Struct({
  DisplayValue: Schema.String,
  Scores: ScoresSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      DisplayValue: 'Ar e Ventilação',
      Scores: {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    },
  ],
})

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
}).annotate({
  jsonSchemaExamples: [
    {
      accountId: 'my-account-id',
      accountName: 'my-account',
      carttag: null,
      checkouttag: null,
      dataEntityId: 'CL',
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

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const FieldSchema = Schema.Struct({
  displayName: Schema.String,
  isFilter: Schema.Boolean,
  isInternal: Schema.Boolean,
  isNullable: Schema.Boolean,
  isSearchable: Schema.Boolean,
  name: Schema.String,
  type: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      displayName: 'Atualizado em',
      isFilter: true,
      isInternal: true,
      isNullable: true,
      isSearchable: false,
      name: 'updatedIn',
      type: 'Date and Time',
    },
  ],
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const GetdataentityfieldsSchema = Schema.Struct({
  acronym: Schema.String,
  allowGetAll: Schema.Boolean,
  fields: Schema.Array(FieldSchema).annotate({ description: '' }),
  name: Schema.String,
  primaryKeyType: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      acronym: 'SP',
      allowGetAll: false,
      fields: [
        {
          displayName: 'Atualizado em',
          isFilter: true,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'updatedIn',
          type: 'Date and Time',
        },
        {
          displayName: 'Atualizado por',
          isFilter: true,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'updatedBy',
          type: 'User Login',
        },
        {
          displayName: 'Auto increment',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Auto_Increment',
          type: 'Auto Increment',
        },
        {
          displayName: 'Boolean',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Boolean',
          type: 'Boolean',
        },
        {
          displayName: 'Criado em',
          isFilter: true,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'createdIn',
          type: 'Date and Time',
        },
        {
          displayName: 'Criado por',
          isFilter: true,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'createdBy',
          type: 'User Login',
        },
        {
          displayName: 'Currency',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Currency',
          type: 'Currency',
        },
        {
          displayName: 'Date',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Date',
          type: 'Date',
        },
        {
          displayName: 'Date and Time',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Date_Time',
          type: 'Date and Time',
        },
        {
          displayName: 'Decimal',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Decimal',
          type: 'Decimal',
        },
        {
          displayName: 'Email',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'Email',
          type: 'Email',
        },
        {
          displayName: 'Entidade de dados',
          isFilter: false,
          isInternal: true,
          isNullable: false,
          isSearchable: true,
          name: 'dataEntityId',
          type: 'Varchar 10',
        },
        {
          displayName: 'File',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'File',
          type: 'File',
        },
        {
          displayName: 'Filtro automático',
          isFilter: false,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'auto_filter',
          type: 'Text',
        },
        {
          displayName: 'ID da loja',
          isFilter: false,
          isInternal: true,
          isNullable: false,
          isSearchable: false,
          name: 'accountId',
          type: 'Varchar 50',
        },
        {
          displayName: 'Id do documento',
          isFilter: false,
          isInternal: true,
          isNullable: false,
          isSearchable: true,
          name: 'id',
          type: 'Varchar 100',
        },
        {
          displayName: 'Integer',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Integer',
          type: 'Integer',
        },
        {
          displayName: 'Long',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Long',
          type: 'Long',
        },
        {
          displayName: 'Nome da loja',
          isFilter: false,
          isInternal: true,
          isNullable: false,
          isSearchable: true,
          name: 'accountName',
          type: 'Varchar 100',
        },
        {
          displayName: 'Percent',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Percent',
          type: 'Percent',
        },
        {
          displayName: 'Relationship',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'Relationship',
          type: 'Relationship',
        },
        {
          displayName: 'Score2',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Score2',
          type: 'Score2',
        },
        {
          displayName: 'Seguidores',
          isFilter: false,
          isInternal: true,
          isNullable: true,
          isSearchable: true,
          name: 'followers',
          type: 'Text',
        },
        {
          displayName: 'Tags',
          isFilter: false,
          isInternal: true,
          isNullable: true,
          isSearchable: true,
          name: 'tags',
          type: 'Text',
        },
        {
          displayName: 'Text',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Text',
          type: 'Text',
        },
        {
          displayName: 'Time',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'Time',
          type: 'Time',
        },
        {
          displayName: 'Ultima interação em',
          isFilter: true,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'lastInteractionIn',
          type: 'Date and Time',
        },
        {
          displayName: 'Ultima interação por',
          isFilter: true,
          isInternal: true,
          isNullable: true,
          isSearchable: false,
          name: 'lastInteractionBy',
          type: 'User Login',
        },
        {
          displayName: 'URL',
          isFilter: true,
          isInternal: false,
          isNullable: true,
          isSearchable: false,
          name: 'URL',
          type: 'URL',
        },
        {
          displayName: 'User Login',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'User_Login',
          type: 'User Login',
        },
        {
          displayName: 'Varchar 10',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'Varchar10',
          type: 'Varchar 10',
        },
        {
          displayName: 'Varchar 100',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'Varchar100',
          type: 'Varchar 100',
        },
        {
          displayName: 'Varchar 50',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'Varchar50',
          type: 'Varchar 50',
        },
        {
          displayName: 'Varchar 750',
          isFilter: false,
          isInternal: false,
          isNullable: true,
          isSearchable: true,
          name: 'Varchar750',
          type: 'Varchar 750',
        },
      ],
      name: 'Sample',
      primaryKeyType: 'GUID',
    },
  ],
})

export type Getdataentityfields = Schema.Schema.Type<typeof GetdataentityfieldsSchema>

export const GetversionSchema = Schema.Struct({
  author: Schema.String,
  document: DocumentSchema,
  id: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      author: 'user-id',
      document: {
        accountId: 'my-account-id',
        accountName: 'my-account',
        carttag: null,
        checkouttag: null,
        dataEntityId: 'CL',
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

export type Getversion = Schema.Schema.Type<typeof GetversionSchema>

export const ListdataentitySchema = Schema.Struct({
  acronym: Schema.String,
  allowGetAll: Schema.Boolean,
  name: Schema.String,
  primaryKeyType: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' },
  ],
})

export type Listdataentity = Schema.Schema.Type<typeof ListdataentitySchema>

export const ListversionSchema = Schema.Struct({ date: Schema.String, id: Schema.String }).annotate(
  {
    jsonSchemaExamples: [
      { date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' },
    ],
  },
)

export type Listversion = Schema.Schema.Type<typeof ListversionSchema>

export const PutscorebyfieldRequestSchema = Schema.Struct({
  key: Schema.String,
  point: Schema.Number.check(Schema.isInt32()),
  until: Schema.String,
}).annotate({ jsonSchemaExamples: [{ key: 'first key', point: 1, until: '10m' }] })

export type PutscorebyfieldRequest = Schema.Schema.Type<typeof PutscorebyfieldRequestSchema>

export const PutscoresRequestSchema = Schema.Struct({
  field: Schema.String,
  key: Schema.String,
  point: Schema.Number.check(Schema.isInt32()),
  until: Schema.String,
}).annotate({ jsonSchemaExamples: [{ field: 'carttag', key: 'Payment', point: 1, until: '10m' }] })

export type PutscoresRequest = Schema.Schema.Type<typeof PutscoresRequestSchema>

export const PutversionSchema = Schema.Struct({ Href: Schema.String, Id: Schema.String }).annotate({
  jsonSchemaExamples: [
    {
      Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
      Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
    },
  ],
})

export type Putversion = Schema.Schema.Type<typeof PutversionSchema>

export const UpdateentiredocumentRequestSchema = Schema.Struct({
  Boolean: Schema.Boolean,
  Currency: Schema.Number,
  Date: Schema.String,
  Date_Time: Schema.String,
  Decimal: Schema.Number,
  Email: Schema.String,
  Integer: Schema.Number.check(Schema.isInt32()),
  Long: Schema.Number.check(Schema.isInt32()),
  Percent: Schema.Number,
  Relationship: Schema.String,
  Text: Schema.String,
  Time: Schema.String,
  URL: Schema.String,
  Varchar10: Schema.String,
  Varchar100: Schema.String,
  Varchar50: Schema.String,
  Varchar750: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      Boolean: true,
      Currency: 2.5,
      Date: '1992-11-17',
      Date_Time: '2016-09-14T19:21:01.3163733Z',
      Decimal: 2.5,
      Email: 'meu@email.com',
      Integer: 1000000,
      Long: 1000000000,
      Percent: 85.42,
      Relationship: '5eb31afb-7ab0-11e6-94b4-0a44686e393f',
      Text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      Time: '23:50',
      URL: 'http://www.vtex.com',
      Varchar10: 'Lorem ipsu',
      Varchar100: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
      Varchar50: 'Lorem ipsum dolor sit amet, consectetur adipiscing',
      Varchar750: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    },
  ],
})

export type UpdateentiredocumentRequest = Schema.Schema.Type<
  typeof UpdateentiredocumentRequestSchema
>

export const UpdatepartialdocumentRequestSchema = Schema.Struct({
  Boolean: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ Boolean: false }] })

export type UpdatepartialdocumentRequest = Schema.Schema.Type<
  typeof UpdatepartialdocumentRequestSchema
>

export const UsingfiltersSchema = Schema.Struct({
  campo1: Schema.String,
  campo2: Schema.String,
  campo3: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ campo1: 'valor1', campo2: 'valor2', campo3: 3 }] })

export type Usingfilters = Schema.Schema.Type<typeof UsingfiltersSchema>

export const ValidateDocumentbyClustersRequestSchema = Schema.Struct({
  name: Schema.String,
  rule: Schema.String,
}).annotate({ jsonSchemaExamples: [{ name: 'male', rule: 'gender=male' }] })

export type ValidateDocumentbyClustersRequest = Schema.Schema.Type<
  typeof ValidateDocumentbyClustersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiDataentitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ListdataentitySchema)),
})

export const getApiDataentitiesAcronymHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetdataentityfieldsSchema),
})

export const putApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(CreatenewdocumentSchema),
})

export const patchApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsingfiltersSchema),
})

export const putApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
})

export const patchApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiDataentitiesAcronymDocumentsIdClustersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)),
})

export const putApiDataentitiesAcronymDocumentsIdScoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(PutscoresRequestSchema).annotate({ description: '' }),
  ),
})

export const putApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
      'field-name': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{field-name}}')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PutscorebyfieldRequestSchema),
})

export const deleteApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
      'field-name': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{field-name}}')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeletescorebyfieldRequestSchema),
})

export const getApiDataentitiesAcronymDocumentsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ListversionSchema)),
})

export const getApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
      versionId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetversionSchema),
})

export const putApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
      versionId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PutversionSchema),
})

export const postApiDataentitiesAcronymDocumentsIdFieldAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
      field: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{field}}'))),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.instanceOf(File).annotate({ description: 'File to be uploaded' })),
        ),
      ),
    }),
  ),
})

export const getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
      field: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{field}}'))),
      'file-name': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{file-name}}')),
      ),
    }),
  ),
})

export const getApiDataentitiesAcronymScrollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
    }),
  ),
})

export const getApiDataentitiesAcronymSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      acronym: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document')),
      ),
      _where: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('firstName is not null')),
      ),
      _schema: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{schema}}'))),
      _keyword: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('String to search')),
      ),
      _sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('firstName ASC'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
      ),
      'rest-range': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('resources=0-10')),
      ),
    }),
  ),
})
