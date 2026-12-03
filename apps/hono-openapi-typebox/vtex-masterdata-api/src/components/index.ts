import { Type, type Static } from 'typebox'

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

export const CreatenewdocumentSchema = Type.Object(
  { Href: Type.String(), Id: Type.String() },
  {
    ref: 'Createnewdocument',
    examples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  },
)

export type Createnewdocument = Static<typeof CreatenewdocumentSchema>

export const CreatenewdocumentRequestSchema = Type.Object(
  {
    Boolean: Type.Boolean(),
    Currency: Type.Number(),
    Date: Type.String(),
    Date_Time: Type.String(),
    Decimal: Type.Number(),
    Email: Type.String(),
    Integer: Type.Integer(),
    Long: Type.Integer(),
    Percent: Type.Number(),
    Relationship: Type.String(),
    Text: Type.String(),
    Time: Type.String(),
    URL: Type.String(),
    Varchar10: Type.String(),
    Varchar100: Type.String(),
    Varchar50: Type.String(),
    Varchar750: Type.String(),
  },
  {
    ref: 'CreatenewdocumentRequest',
    examples: [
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
  },
)

export type CreatenewdocumentRequest = Static<typeof CreatenewdocumentRequestSchema>

export const CreateorupdateentiredocumentRequestSchema = Type.Object(
  {
    Boolean: Type.Boolean(),
    Currency: Type.Number(),
    Date: Type.String(),
    Date_Time: Type.String(),
    Decimal: Type.Number(),
    Email: Type.String(),
    Integer: Type.Integer(),
    Long: Type.Integer(),
    Percent: Type.Number(),
    Relationship: Type.String(),
    Text: Type.String(),
    Time: Type.String(),
    URL: Type.String(),
    Varchar10: Type.String(),
    Varchar100: Type.String(),
    Varchar50: Type.String(),
    Varchar750: Type.String(),
    id: Type.String(),
  },
  {
    ref: 'CreateorupdateentiredocumentRequest',
    examples: [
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
  },
)

export type CreateorupdateentiredocumentRequest = Static<
  typeof CreateorupdateentiredocumentRequestSchema
>

export const CreateorupdatepartialdocumentRequestSchema = Type.Object(
  { Boolean: Type.Boolean(), id: Type.String() },
  {
    ref: 'CreateorupdatepartialdocumentRequest',
    examples: [{ Boolean: true, id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e' }],
  },
)

export type CreateorupdatepartialdocumentRequest = Static<
  typeof CreateorupdatepartialdocumentRequestSchema
>

export const DeletescorebyfieldRequestSchema = Type.Object(
  { key: Type.String() },
  { ref: 'DeletescorebyfieldRequest', examples: [{ key: 'first key' }] },
)

export type DeletescorebyfieldRequest = Static<typeof DeletescorebyfieldRequestSchema>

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
  },
)

export type Document = Static<typeof DocumentSchema>

export const FieldSchema = Type.Object(
  {
    displayName: Type.String(),
    isFilter: Type.Boolean(),
    isInternal: Type.Boolean(),
    isNullable: Type.Boolean(),
    isSearchable: Type.Boolean(),
    name: Type.String(),
    type: Type.String(),
  },
  {
    ref: 'Field',
    examples: [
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
  },
)

export type Field = Static<typeof FieldSchema>

export const GetdataentityfieldsSchema = Type.Object(
  {
    acronym: Type.String(),
    allowGetAll: Type.Boolean(),
    fields: Type.Array(FieldSchema, { description: '' }),
    name: Type.String(),
    primaryKeyType: Type.String(),
  },
  {
    ref: 'Getdataentityfields',
    examples: [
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
  },
)

export type Getdataentityfields = Static<typeof GetdataentityfieldsSchema>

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
  },
)

export type Getversion = Static<typeof GetversionSchema>

export const ListdataentitySchema = Type.Object(
  {
    acronym: Type.String(),
    allowGetAll: Type.Boolean(),
    name: Type.String(),
    primaryKeyType: Type.String(),
  },
  {
    ref: 'Listdataentity',
    examples: [{ acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' }],
  },
)

export type Listdataentity = Static<typeof ListdataentitySchema>

export const ListversionSchema = Type.Object(
  { date: Type.String(), id: Type.String() },
  {
    ref: 'Listversion',
    examples: [{ date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' }],
  },
)

export type Listversion = Static<typeof ListversionSchema>

export const PutscorebyfieldRequestSchema = Type.Object(
  { key: Type.String(), point: Type.Integer(), until: Type.String() },
  { ref: 'PutscorebyfieldRequest', examples: [{ key: 'first key', point: 1, until: '10m' }] },
)

export type PutscorebyfieldRequest = Static<typeof PutscorebyfieldRequestSchema>

export const PutscoresRequestSchema = Type.Object(
  { field: Type.String(), key: Type.String(), point: Type.Integer(), until: Type.String() },
  {
    ref: 'PutscoresRequest',
    examples: [{ field: 'carttag', key: 'Payment', point: 1, until: '10m' }],
  },
)

export type PutscoresRequest = Static<typeof PutscoresRequestSchema>

export const PutversionSchema = Type.Object(
  { Href: Type.String(), Id: Type.String() },
  {
    ref: 'Putversion',
    examples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  },
)

export type Putversion = Static<typeof PutversionSchema>

export const UpdateentiredocumentRequestSchema = Type.Object(
  {
    Boolean: Type.Boolean(),
    Currency: Type.Number(),
    Date: Type.String(),
    Date_Time: Type.String(),
    Decimal: Type.Number(),
    Email: Type.String(),
    Integer: Type.Integer(),
    Long: Type.Integer(),
    Percent: Type.Number(),
    Relationship: Type.String(),
    Text: Type.String(),
    Time: Type.String(),
    URL: Type.String(),
    Varchar10: Type.String(),
    Varchar100: Type.String(),
    Varchar50: Type.String(),
    Varchar750: Type.String(),
  },
  {
    ref: 'UpdateentiredocumentRequest',
    examples: [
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
  },
)

export type UpdateentiredocumentRequest = Static<typeof UpdateentiredocumentRequestSchema>

export const UpdatepartialdocumentRequestSchema = Type.Object(
  { Boolean: Type.Boolean() },
  { ref: 'UpdatepartialdocumentRequest', examples: [{ Boolean: false }] },
)

export type UpdatepartialdocumentRequest = Static<typeof UpdatepartialdocumentRequestSchema>

export const UsingfiltersSchema = Type.Object(
  { campo1: Type.String(), campo2: Type.String(), campo3: Type.Integer() },
  { ref: 'Usingfilters', examples: [{ campo1: 'valor1', campo2: 'valor2', campo3: 3 }] },
)

export type Usingfilters = Static<typeof UsingfiltersSchema>

export const ValidateDocumentbyClustersRequestSchema = Type.Object(
  { name: Type.String(), rule: Type.String() },
  { ref: 'ValidateDocumentbyClustersRequest', examples: [{ name: 'male', rule: 'gender=male' }] },
)

export type ValidateDocumentbyClustersRequest = Static<
  typeof ValidateDocumentbyClustersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
