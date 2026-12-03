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

export const CreatenewdocumentSchema = t.Object(
  { Href: t.String(), Id: t.String() },
  {
    example: {
      Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
      Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
    },
    title: 'Createnewdocument',
  },
)

export const CreatenewdocumentRequestSchema = t.Object(
  {
    Boolean: t.Boolean(),
    Currency: t.Number(),
    Date: t.String(),
    Date_Time: t.String(),
    Decimal: t.Number(),
    Email: t.String(),
    Integer: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Long: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Percent: t.Number(),
    Relationship: t.String(),
    Text: t.String(),
    Time: t.String(),
    URL: t.String(),
    Varchar10: t.String(),
    Varchar100: t.String(),
    Varchar50: t.String(),
    Varchar750: t.String(),
  },
  {
    example: {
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
    title: 'CreatenewdocumentRequest',
  },
)

export const CreateorupdateentiredocumentRequestSchema = t.Object(
  {
    Boolean: t.Boolean(),
    Currency: t.Number(),
    Date: t.String(),
    Date_Time: t.String(),
    Decimal: t.Number(),
    Email: t.String(),
    Integer: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Long: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Percent: t.Number(),
    Relationship: t.String(),
    Text: t.String(),
    Time: t.String(),
    URL: t.String(),
    Varchar10: t.String(),
    Varchar100: t.String(),
    Varchar50: t.String(),
    Varchar750: t.String(),
    id: t.String(),
  },
  {
    example: {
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
    title: 'CreateorupdateentiredocumentRequest',
  },
)

export const CreateorupdatepartialdocumentRequestSchema = t.Object(
  { Boolean: t.Boolean(), id: t.String() },
  {
    example: { Boolean: true, id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e' },
    title: 'CreateorupdatepartialdocumentRequest',
  },
)

export const DeletescorebyfieldRequestSchema = t.Object(
  { key: t.String() },
  { example: { key: 'first key' }, title: 'DeletescorebyfieldRequest' },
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
    title: 'Document',
  },
)

export const FieldSchema = t.Object(
  {
    displayName: t.String(),
    isFilter: t.Boolean(),
    isInternal: t.Boolean(),
    isNullable: t.Boolean(),
    isSearchable: t.Boolean(),
    name: t.String(),
    type: t.String(),
  },
  {
    example: {
      displayName: 'Atualizado em',
      isFilter: true,
      isInternal: true,
      isNullable: true,
      isSearchable: false,
      name: 'updatedIn',
      type: 'Date and Time',
    },
    title: 'Field',
  },
)

export const GetdataentityfieldsSchema = t.Object(
  {
    acronym: t.String(),
    allowGetAll: t.Boolean(),
    fields: t.Array(FieldSchema, { description: '' }),
    name: t.String(),
    primaryKeyType: t.String(),
  },
  {
    example: {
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
    title: 'Getdataentityfields',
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
    title: 'Getversion',
  },
)

export const ListdataentitySchema = t.Object(
  { acronym: t.String(), allowGetAll: t.Boolean(), name: t.String(), primaryKeyType: t.String() },
  {
    example: { acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' },
    title: 'Listdataentity',
  },
)

export const ListversionSchema = t.Object(
  { date: t.String(), id: t.String() },
  {
    example: { date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' },
    title: 'Listversion',
  },
)

export const PutscorebyfieldRequestSchema = t.Object(
  {
    key: t.String(),
    point: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    until: t.String(),
  },
  { example: { key: 'first key', point: 1, until: '10m' }, title: 'PutscorebyfieldRequest' },
)

export const PutscoresRequestSchema = t.Object(
  {
    field: t.String(),
    key: t.String(),
    point: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    until: t.String(),
  },
  {
    example: { field: 'carttag', key: 'Payment', point: 1, until: '10m' },
    title: 'PutscoresRequest',
  },
)

export const PutversionSchema = t.Object(
  { Href: t.String(), Id: t.String() },
  {
    example: {
      Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
      Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
    },
    title: 'Putversion',
  },
)

export const UpdateentiredocumentRequestSchema = t.Object(
  {
    Boolean: t.Boolean(),
    Currency: t.Number(),
    Date: t.String(),
    Date_Time: t.String(),
    Decimal: t.Number(),
    Email: t.String(),
    Integer: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Long: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Percent: t.Number(),
    Relationship: t.String(),
    Text: t.String(),
    Time: t.String(),
    URL: t.String(),
    Varchar10: t.String(),
    Varchar100: t.String(),
    Varchar50: t.String(),
    Varchar750: t.String(),
  },
  {
    example: {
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
    title: 'UpdateentiredocumentRequest',
  },
)

export const UpdatepartialdocumentRequestSchema = t.Object(
  { Boolean: t.Boolean() },
  { example: { Boolean: false }, title: 'UpdatepartialdocumentRequest' },
)

export const UsingfiltersSchema = t.Object(
  {
    campo1: t.String(),
    campo2: t.String(),
    campo3: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { campo1: 'valor1', campo2: 'valor2', campo3: 3 }, title: 'Usingfilters' },
)

export const ValidateDocumentbyClustersRequestSchema = t.Object(
  { name: t.String(), rule: t.String() },
  { example: { name: 'male', rule: 'gender=male' }, title: 'ValidateDocumentbyClustersRequest' },
)
