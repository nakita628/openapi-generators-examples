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

export const CreatenewdocumentSchema = z
  .object({ Href: z.string(), Id: z.string() })
  .meta({
    examples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })

export type Createnewdocument = z.infer<typeof CreatenewdocumentSchema>

export const CreatenewdocumentRequestSchema = z
  .object({
    Boolean: z.boolean(),
    Currency: z.number(),
    Date: z.string(),
    Date_Time: z.string(),
    Decimal: z.number(),
    Email: z.string(),
    Integer: z.int32(),
    Long: z.int32(),
    Percent: z.number(),
    Relationship: z.string(),
    Text: z.string(),
    Time: z.string(),
    URL: z.string(),
    Varchar10: z.string(),
    Varchar100: z.string(),
    Varchar50: z.string(),
    Varchar750: z.string(),
  })
  .meta({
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
  })

export type CreatenewdocumentRequest = z.infer<typeof CreatenewdocumentRequestSchema>

export const CreateorupdateentiredocumentRequestSchema = z
  .object({
    Boolean: z.boolean(),
    Currency: z.number(),
    Date: z.string(),
    Date_Time: z.string(),
    Decimal: z.number(),
    Email: z.string(),
    Integer: z.int32(),
    Long: z.int32(),
    Percent: z.number(),
    Relationship: z.string(),
    Text: z.string(),
    Time: z.string(),
    URL: z.string(),
    Varchar10: z.string(),
    Varchar100: z.string(),
    Varchar50: z.string(),
    Varchar750: z.string(),
    id: z.string(),
  })
  .meta({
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
  })

export type CreateorupdateentiredocumentRequest = z.infer<
  typeof CreateorupdateentiredocumentRequestSchema
>

export const CreateorupdatepartialdocumentRequestSchema = z
  .object({ Boolean: z.boolean(), id: z.string() })
  .meta({ examples: [{ Boolean: true, id: '4e4c55ac-e491-11e6-94f4-0ac138d2d42e' }] })

export type CreateorupdatepartialdocumentRequest = z.infer<
  typeof CreateorupdatepartialdocumentRequestSchema
>

export const DeletescorebyfieldRequestSchema = z
  .object({ key: z.string() })
  .meta({ examples: [{ key: 'first key' }] })

export type DeletescorebyfieldRequest = z.infer<typeof DeletescorebyfieldRequestSchema>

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

export type Document = z.infer<typeof DocumentSchema>

export const FieldSchema = z
  .object({
    displayName: z.string(),
    isFilter: z.boolean(),
    isInternal: z.boolean(),
    isNullable: z.boolean(),
    isSearchable: z.boolean(),
    name: z.string(),
    type: z.string(),
  })
  .meta({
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
  })

export type Field = z.infer<typeof FieldSchema>

export const GetdataentityfieldsSchema = z
  .object({
    acronym: z.string(),
    allowGetAll: z.boolean(),
    fields: z.array(FieldSchema).meta({ description: '' }),
    name: z.string(),
    primaryKeyType: z.string(),
  })
  .meta({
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
  })

export type Getdataentityfields = z.infer<typeof GetdataentityfieldsSchema>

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

export type Getversion = z.infer<typeof GetversionSchema>

export const ListdataentitySchema = z
  .object({
    acronym: z.string(),
    allowGetAll: z.boolean(),
    name: z.string(),
    primaryKeyType: z.string(),
  })
  .meta({
    examples: [{ acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' }],
  })

export type Listdataentity = z.infer<typeof ListdataentitySchema>

export const ListversionSchema = z
  .object({ date: z.string(), id: z.string() })
  .meta({
    examples: [{ date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' }],
  })

export type Listversion = z.infer<typeof ListversionSchema>

export const PutscorebyfieldRequestSchema = z
  .object({ key: z.string(), point: z.int32(), until: z.string() })
  .meta({ examples: [{ key: 'first key', point: 1, until: '10m' }] })

export type PutscorebyfieldRequest = z.infer<typeof PutscorebyfieldRequestSchema>

export const PutscoresRequestSchema = z
  .object({ field: z.string(), key: z.string(), point: z.int32(), until: z.string() })
  .meta({ examples: [{ field: 'carttag', key: 'Payment', point: 1, until: '10m' }] })

export type PutscoresRequest = z.infer<typeof PutscoresRequestSchema>

export const PutversionSchema = z
  .object({ Href: z.string(), Id: z.string() })
  .meta({
    examples: [
      {
        Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
        Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })

export type Putversion = z.infer<typeof PutversionSchema>

export const UpdateentiredocumentRequestSchema = z
  .object({
    Boolean: z.boolean(),
    Currency: z.number(),
    Date: z.string(),
    Date_Time: z.string(),
    Decimal: z.number(),
    Email: z.string(),
    Integer: z.int32(),
    Long: z.int32(),
    Percent: z.number(),
    Relationship: z.string(),
    Text: z.string(),
    Time: z.string(),
    URL: z.string(),
    Varchar10: z.string(),
    Varchar100: z.string(),
    Varchar50: z.string(),
    Varchar750: z.string(),
  })
  .meta({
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
  })

export type UpdateentiredocumentRequest = z.infer<typeof UpdateentiredocumentRequestSchema>

export const UpdatepartialdocumentRequestSchema = z
  .object({ Boolean: z.boolean() })
  .meta({ examples: [{ Boolean: false }] })

export type UpdatepartialdocumentRequest = z.infer<typeof UpdatepartialdocumentRequestSchema>

export const UsingfiltersSchema = z
  .object({ campo1: z.string(), campo2: z.string(), campo3: z.int32() })
  .meta({ examples: [{ campo1: 'valor1', campo2: 'valor2', campo3: 3 }] })

export type Usingfilters = z.infer<typeof UsingfiltersSchema>

export const ValidateDocumentbyClustersRequestSchema = z
  .object({ name: z.string(), rule: z.string() })
  .meta({ examples: [{ name: 'male', rule: 'gender=male' }] })

export type ValidateDocumentbyClustersRequest = z.infer<
  typeof ValidateDocumentbyClustersRequestSchema
>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiDataentitiesHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
  response: z.array(ListdataentitySchema),
})

export const getApiDataentitiesAcronymHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
  response: GetdataentityfieldsSchema,
})

export const putApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.object({}),
})

export const postApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.object({}),
  response: CreatenewdocumentSchema,
})

export const patchApiDataentitiesAcronymDocumentsHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.object({}),
})

export const getApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
  response: UsingfiltersSchema,
})

export const putApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.object({}),
})

export const deleteApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
})

export const patchApiDataentitiesAcronymDocumentsIdHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.object({}),
})

export const postApiDataentitiesAcronymDocumentsIdClustersHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.array(z.any()),
})

export const putApiDataentitiesAcronymDocumentsIdScoreHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: z.array(PutscoresRequestSchema).meta({ description: '' }),
})

export const putApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler = defineHandler({
  param: z.object({
    acronym: z.string().default('{{acronym}}'),
    id: z.string().default('{{id}}'),
    'field-name': z.string().default('{{field-name}}'),
  }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: PutscorebyfieldRequestSchema,
})

export const deleteApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler = defineHandler({
  param: z.object({
    acronym: z.string().default('{{acronym}}'),
    id: z.string().default('{{id}}'),
    'field-name': z.string().default('{{field-name}}'),
  }),
  header: z.object({ accept: z.string().default('application/vnd.vtex.ds.v10+json') }),
  json: DeletescorebyfieldRequestSchema,
})

export const getApiDataentitiesAcronymDocumentsIdVersionsHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
  response: z.array(ListversionSchema),
})

export const getApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    acronym: z.string().default('{{acronym}}'),
    id: z.string().default('{{id}}'),
    versionId: z.string().default('{{versionId}}'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
  response: GetversionSchema,
})

export const putApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({
    acronym: z.string().default('{{acronym}}'),
    id: z.string().default('{{id}}'),
    versionId: z.string().default('{{versionId}}'),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
  response: PutversionSchema,
})

export const postApiDataentitiesAcronymDocumentsIdFieldAttachmentsHandler = defineHandler({
  param: z.object({
    acronym: z.string().default('{{acronym}}'),
    id: z.string().default('{{id}}'),
    field: z.string().default('{{field}}'),
  }),
  form: z.object({
    file: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.file().meta({ description: 'File to be uploaded' })),
    ),
  }),
})

export const getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameHandler = defineHandler({
  param: z.object({
    acronym: z.string().default('{{acronym}}'),
    id: z.string().default('{{id}}'),
    field: z.string().default('{{field}}'),
    'file-name': z.string().default('{{file-name}}'),
  }),
})

export const getApiDataentitiesAcronymScrollHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
  }),
})

export const getApiDataentitiesAcronymSearchHandler = defineHandler({
  param: z.object({ acronym: z.string().default('{{acronym}}') }),
  query: z.object({
    _fields: z.string().default('email,firstName,document').exactOptional(),
    _where: z.string().default('firstName is not null').exactOptional(),
    _schema: z.string().default('{{schema}}').exactOptional(),
    _keyword: z.string().default('String to search').exactOptional(),
    _sort: z.string().default('firstName ASC').exactOptional(),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/vnd.vtex.ds.v10+json'),
    'rest-range': z.string().default('resources=0-10'),
  }),
})
