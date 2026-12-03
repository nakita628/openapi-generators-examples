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

export const CreatenewdocumentSchema = v.pipe(
  v.object({ Href: v.string(), Id: v.string() }),
  v.metadata({
    examples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  }),
)

export type Createnewdocument = v.InferOutput<typeof CreatenewdocumentSchema>

export const CreatenewdocumentRequestSchema = v.pipe(
  v.object({
    Boolean: v.boolean(),
    Currency: v.number(),
    Date: v.string(),
    Date_Time: v.string(),
    Decimal: v.number(),
    Email: v.string(),
    Integer: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Long: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Percent: v.number(),
    Relationship: v.string(),
    Text: v.string(),
    Time: v.string(),
    URL: v.string(),
    Varchar10: v.string(),
    Varchar100: v.string(),
    Varchar50: v.string(),
    Varchar750: v.string(),
  }),
  v.metadata({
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
  }),
)

export type CreatenewdocumentRequest = v.InferOutput<typeof CreatenewdocumentRequestSchema>

export const CreateorupdateentiredocumentRequestSchema = v.pipe(
  v.object({
    Boolean: v.boolean(),
    Currency: v.number(),
    Date: v.string(),
    Date_Time: v.string(),
    Decimal: v.number(),
    Email: v.string(),
    Integer: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Long: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Percent: v.number(),
    Relationship: v.string(),
    Text: v.string(),
    Time: v.string(),
    URL: v.string(),
    Varchar10: v.string(),
    Varchar100: v.string(),
    Varchar50: v.string(),
    Varchar750: v.string(),
    id: v.string(),
  }),
  v.metadata({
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
  }),
)

export type CreateorupdateentiredocumentRequest = v.InferOutput<
  typeof CreateorupdateentiredocumentRequestSchema
>

export const CreateorupdatepartialdocumentRequestSchema = v.pipe(
  v.object({ Boolean: v.boolean(), id: v.string() }),
  v.metadata({ examples: [{ Boolean: true, id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e' }] }),
)

export type CreateorupdatepartialdocumentRequest = v.InferOutput<
  typeof CreateorupdatepartialdocumentRequestSchema
>

export const DeletescorebyfieldRequestSchema = v.pipe(
  v.object({ key: v.string() }),
  v.metadata({ examples: [{ key: 'first key' }] }),
)

export type DeletescorebyfieldRequest = v.InferOutput<typeof DeletescorebyfieldRequestSchema>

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
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const FieldSchema = v.pipe(
  v.object({
    displayName: v.string(),
    isFilter: v.boolean(),
    isInternal: v.boolean(),
    isNullable: v.boolean(),
    isSearchable: v.boolean(),
    name: v.string(),
    type: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const GetdataentityfieldsSchema = v.pipe(
  v.object({
    acronym: v.string(),
    allowGetAll: v.boolean(),
    fields: v.pipe(v.array(FieldSchema), v.description('')),
    name: v.string(),
    primaryKeyType: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Getdataentityfields = v.InferOutput<typeof GetdataentityfieldsSchema>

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
  }),
)

export type Getversion = v.InferOutput<typeof GetversionSchema>

export const ListdataentitySchema = v.pipe(
  v.object({
    acronym: v.string(),
    allowGetAll: v.boolean(),
    name: v.string(),
    primaryKeyType: v.string(),
  }),
  v.metadata({
    examples: [{ acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' }],
  }),
)

export type Listdataentity = v.InferOutput<typeof ListdataentitySchema>

export const ListversionSchema = v.pipe(
  v.object({ date: v.string(), id: v.string() }),
  v.metadata({
    examples: [{ date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' }],
  }),
)

export type Listversion = v.InferOutput<typeof ListversionSchema>

export const PutscorebyfieldRequestSchema = v.pipe(
  v.object({
    key: v.string(),
    point: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    until: v.string(),
  }),
  v.metadata({ examples: [{ key: 'first key', point: 1, until: '10m' }] }),
)

export type PutscorebyfieldRequest = v.InferOutput<typeof PutscorebyfieldRequestSchema>

export const PutscoresRequestSchema = v.pipe(
  v.object({
    field: v.string(),
    key: v.string(),
    point: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    until: v.string(),
  }),
  v.metadata({ examples: [{ field: 'carttag', key: 'Payment', point: 1, until: '10m' }] }),
)

export type PutscoresRequest = v.InferOutput<typeof PutscoresRequestSchema>

export const PutversionSchema = v.pipe(
  v.object({ Href: v.string(), Id: v.string() }),
  v.metadata({
    examples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  }),
)

export type Putversion = v.InferOutput<typeof PutversionSchema>

export const UpdateentiredocumentRequestSchema = v.pipe(
  v.object({
    Boolean: v.boolean(),
    Currency: v.number(),
    Date: v.string(),
    Date_Time: v.string(),
    Decimal: v.number(),
    Email: v.string(),
    Integer: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Long: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Percent: v.number(),
    Relationship: v.string(),
    Text: v.string(),
    Time: v.string(),
    URL: v.string(),
    Varchar10: v.string(),
    Varchar100: v.string(),
    Varchar50: v.string(),
    Varchar750: v.string(),
  }),
  v.metadata({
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
  }),
)

export type UpdateentiredocumentRequest = v.InferOutput<typeof UpdateentiredocumentRequestSchema>

export const UpdatepartialdocumentRequestSchema = v.pipe(
  v.object({ Boolean: v.boolean() }),
  v.metadata({ examples: [{ Boolean: false }] }),
)

export type UpdatepartialdocumentRequest = v.InferOutput<typeof UpdatepartialdocumentRequestSchema>

export const UsingfiltersSchema = v.pipe(
  v.object({
    campo1: v.string(),
    campo2: v.string(),
    campo3: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ campo1: 'valor1', campo2: 'valor2', campo3: 3 }] }),
)

export type Usingfilters = v.InferOutput<typeof UsingfiltersSchema>

export const ValidateDocumentbyClustersRequestSchema = v.pipe(
  v.object({ name: v.string(), rule: v.string() }),
  v.metadata({ examples: [{ name: 'male', rule: 'gender=male' }] }),
)

export type ValidateDocumentbyClustersRequest = v.InferOutput<
  typeof ValidateDocumentbyClustersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiDataentitiesHandler = defineHandler({
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
  response: v.array(ListdataentitySchema),
})

export const getApiDataentitiesAcronymHandler = defineHandler({
  param: v.object({ acronym: v.optional(v.string(), '{{acronym}}') }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
  response: GetdataentityfieldsSchema,
})

export const putApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: v.object({ acronym: v.optional(v.string(), '{{acronym}}') }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.object({}),
})

export const postApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: v.object({ acronym: v.optional(v.string(), '{{acronym}}') }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.object({}),
  response: CreatenewdocumentSchema,
})

export const patchApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: v.object({ acronym: v.optional(v.string(), '{{acronym}}') }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.object({}),
})

export const getApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
  response: UsingfiltersSchema,
})

export const putApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.object({}),
})

export const deleteApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
})

export const patchApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.object({}),
})

export const postApiDataentitiesAcronymDocumentsIdClustersHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.array(v.any()),
})

export const putApiDataentitiesAcronymDocumentsIdScoreHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: v.pipe(v.array(PutscoresRequestSchema), v.description('')),
})

export const putApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
    'field-name': v.optional(v.string(), '{{field-name}}'),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: PutscorebyfieldRequestSchema,
})

export const deleteApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
    'field-name': v.optional(v.string(), '{{field-name}}'),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json') }),
  json: DeletescorebyfieldRequestSchema,
})

export const getApiDataentitiesAcronymDocumentsIdVersionsHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
  response: v.array(ListversionSchema),
})

export const getApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
    versionId: v.optional(v.string(), '{{versionId}}'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
  response: GetversionSchema,
})

export const putApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
    versionId: v.optional(v.string(), '{{versionId}}'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
  response: PutversionSchema,
})

export const postApiDataentitiesAcronymDocumentsIdFieldAttachmentsHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
    field: v.optional(v.string(), '{{field}}'),
  }),
  form: v.object({
    file: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.file(), v.description('File to be uploaded'))),
    ),
  }),
})

export const getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    acronym: v.optional(v.string(), '{{acronym}}'),
    id: v.optional(v.string(), '{{id}}'),
    field: v.optional(v.string(), '{{field}}'),
    'file-name': v.optional(v.string(), '{{file-name}}'),
  }),
})

export const getApiDataentitiesAcronymScrollHandler = defineHandler({
  param: v.object({ acronym: v.optional(v.string(), '{{acronym}}') }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
  }),
})

export const getApiDataentitiesAcronymSearchHandler = defineHandler({
  param: v.object({ acronym: v.optional(v.string(), '{{acronym}}') }),
  query: v.object({
    _fields: v.optional(v.string(), 'email,firstName,document'),
    _where: v.optional(v.string(), 'firstName is not null'),
    _schema: v.optional(v.string(), '{{schema}}'),
    _keyword: v.optional(v.string(), 'String to search'),
    _sort: v.optional(v.string(), 'firstName ASC'),
  }),
  header: v.object({
    'content-type': v.optional(v.string(), 'application/json'),
    accept: v.optional(v.string(), 'application/vnd.vtex.ds.v10+json'),
    'rest-range': v.optional(v.string(), 'resources=0-10'),
  }),
})
