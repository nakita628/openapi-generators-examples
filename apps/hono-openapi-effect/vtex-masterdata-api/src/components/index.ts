import { Schema } from 'effect'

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

export const CreatenewdocumentSchema = Schema.Struct({ Href: Schema.String, Id: Schema.String })
  .annotate({
    jsonSchemaExamples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })
  .annotate({ identifier: 'Createnewdocument' })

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
})
  .annotate({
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
  .annotate({ identifier: 'CreatenewdocumentRequest' })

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
})
  .annotate({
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
  .annotate({ identifier: 'CreateorupdateentiredocumentRequest' })

export type CreateorupdateentiredocumentRequest = Schema.Schema.Type<
  typeof CreateorupdateentiredocumentRequestSchema
>

export const CreateorupdatepartialdocumentRequestSchema = Schema.Struct({
  Boolean: Schema.Boolean,
  id: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ Boolean: true, id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e' }] })
  .annotate({ identifier: 'CreateorupdatepartialdocumentRequest' })

export type CreateorupdatepartialdocumentRequest = Schema.Schema.Type<
  typeof CreateorupdatepartialdocumentRequestSchema
>

export const DeletescorebyfieldRequestSchema = Schema.Struct({ key: Schema.String })
  .annotate({ jsonSchemaExamples: [{ key: 'first key' }] })
  .annotate({ identifier: 'DeletescorebyfieldRequest' })

export type DeletescorebyfieldRequest = Schema.Schema.Type<typeof DeletescorebyfieldRequestSchema>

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
  .annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const FieldSchema = Schema.Struct({
  displayName: Schema.String,
  isFilter: Schema.Boolean,
  isInternal: Schema.Boolean,
  isNullable: Schema.Boolean,
  isSearchable: Schema.Boolean,
  name: Schema.String,
  type: Schema.String,
})
  .annotate({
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
  .annotate({ identifier: 'Field' })

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const GetdataentityfieldsSchema = Schema.Struct({
  acronym: Schema.String,
  allowGetAll: Schema.Boolean,
  fields: Schema.Array(FieldSchema).annotate({ description: '' }),
  name: Schema.String,
  primaryKeyType: Schema.String,
})
  .annotate({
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
  .annotate({ identifier: 'Getdataentityfields' })

export type Getdataentityfields = Schema.Schema.Type<typeof GetdataentityfieldsSchema>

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
  .annotate({ identifier: 'Getversion' })

export type Getversion = Schema.Schema.Type<typeof GetversionSchema>

export const ListdataentitySchema = Schema.Struct({
  acronym: Schema.String,
  allowGetAll: Schema.Boolean,
  name: Schema.String,
  primaryKeyType: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      { acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' },
    ],
  })
  .annotate({ identifier: 'Listdataentity' })

export type Listdataentity = Schema.Schema.Type<typeof ListdataentitySchema>

export const ListversionSchema = Schema.Struct({ date: Schema.String, id: Schema.String })
  .annotate({
    jsonSchemaExamples: [
      { date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' },
    ],
  })
  .annotate({ identifier: 'Listversion' })

export type Listversion = Schema.Schema.Type<typeof ListversionSchema>

export const PutscorebyfieldRequestSchema = Schema.Struct({
  key: Schema.String,
  point: Schema.Number.check(Schema.isInt32()),
  until: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ key: 'first key', point: 1, until: '10m' }] })
  .annotate({ identifier: 'PutscorebyfieldRequest' })

export type PutscorebyfieldRequest = Schema.Schema.Type<typeof PutscorebyfieldRequestSchema>

export const PutscoresRequestSchema = Schema.Struct({
  field: Schema.String,
  key: Schema.String,
  point: Schema.Number.check(Schema.isInt32()),
  until: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ field: 'carttag', key: 'Payment', point: 1, until: '10m' }] })
  .annotate({ identifier: 'PutscoresRequest' })

export type PutscoresRequest = Schema.Schema.Type<typeof PutscoresRequestSchema>

export const PutversionSchema = Schema.Struct({ Href: Schema.String, Id: Schema.String })
  .annotate({
    jsonSchemaExamples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })
  .annotate({ identifier: 'Putversion' })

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
})
  .annotate({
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
  .annotate({ identifier: 'UpdateentiredocumentRequest' })

export type UpdateentiredocumentRequest = Schema.Schema.Type<
  typeof UpdateentiredocumentRequestSchema
>

export const UpdatepartialdocumentRequestSchema = Schema.Struct({ Boolean: Schema.Boolean })
  .annotate({ jsonSchemaExamples: [{ Boolean: false }] })
  .annotate({ identifier: 'UpdatepartialdocumentRequest' })

export type UpdatepartialdocumentRequest = Schema.Schema.Type<
  typeof UpdatepartialdocumentRequestSchema
>

export const UsingfiltersSchema = Schema.Struct({
  campo1: Schema.String,
  campo2: Schema.String,
  campo3: Schema.Number.check(Schema.isInt32()),
})
  .annotate({ jsonSchemaExamples: [{ campo1: 'valor1', campo2: 'valor2', campo3: 3 }] })
  .annotate({ identifier: 'Usingfilters' })

export type Usingfilters = Schema.Schema.Type<typeof UsingfiltersSchema>

export const ValidateDocumentbyClustersRequestSchema = Schema.Struct({
  name: Schema.String,
  rule: Schema.String,
})
  .annotate({ jsonSchemaExamples: [{ name: 'male', rule: 'gender=male' }] })
  .annotate({ identifier: 'ValidateDocumentbyClustersRequest' })

export type ValidateDocumentbyClustersRequest = Schema.Schema.Type<
  typeof ValidateDocumentbyClustersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
