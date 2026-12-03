import { type } from 'arktype'

export const ArEVentilaOSchema = type({
  Date: 'string',
  Point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Until: 'string',
})

export type ArEVentilaO = typeof ArEVentilaOSchema.infer

export const CreatenewdocumentSchema = type({ Href: 'string', Id: 'string' })

export type Createnewdocument = typeof CreatenewdocumentSchema.infer

export const CreatenewdocumentRequestSchema = type({
  Boolean: 'boolean',
  Currency: 'number',
  Date: 'string',
  Date_Time: 'string',
  Decimal: 'number',
  Email: 'string',
  Integer: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Long: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Percent: 'number',
  Relationship: 'string',
  Text: 'string',
  Time: 'string',
  URL: 'string',
  Varchar10: 'string',
  Varchar100: 'string',
  Varchar50: 'string',
  Varchar750: 'string',
})

export type CreatenewdocumentRequest = typeof CreatenewdocumentRequestSchema.infer

export const CreateorupdateentiredocumentRequestSchema = type({
  Boolean: 'boolean',
  Currency: 'number',
  Date: 'string',
  Date_Time: 'string',
  Decimal: 'number',
  Email: 'string',
  Integer: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Long: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Percent: 'number',
  Relationship: 'string',
  Text: 'string',
  Time: 'string',
  URL: 'string',
  Varchar10: 'string',
  Varchar100: 'string',
  Varchar50: 'string',
  Varchar750: 'string',
  id: 'string',
})

export type CreateorupdateentiredocumentRequest =
  typeof CreateorupdateentiredocumentRequestSchema.infer

export const CreateorupdatepartialdocumentRequestSchema = type({ Boolean: 'boolean', id: 'string' })

export type CreateorupdatepartialdocumentRequest =
  typeof CreateorupdatepartialdocumentRequestSchema.infer

export const DeletescorebyfieldRequestSchema = type({ key: 'string' })

export type DeletescorebyfieldRequest = typeof DeletescorebyfieldRequestSchema.infer

export const ScoresSchema = type({
  'Ar e Ventilação': type(ArEVentilaOSchema).array().describe(''),
})

export type Scores = typeof ScoresSchema.infer

export const DepartmentVisitedTagSchema = type({ DisplayValue: 'string', Scores: ScoresSchema })

export type DepartmentVisitedTag = typeof DepartmentVisitedTagSchema.infer

export const DocumentSchema = type({
  accountId: 'string',
  accountName: 'string',
  carttag: 'string | null',
  checkouttag: 'string | null',
  dataEntityId: 'string',
  departmentVisitedTag: DepartmentVisitedTagSchema,
  email: 'string',
  followers: type('string[]').describe(''),
  id: 'string',
  rclastsession: 'string',
  rclastsessiondate: 'string',
})

export type Document = typeof DocumentSchema.infer

export const FieldSchema = type({
  displayName: 'string',
  isFilter: 'boolean',
  isInternal: 'boolean',
  isNullable: 'boolean',
  isSearchable: 'boolean',
  name: 'string',
  type: 'string',
})

export type Field = typeof FieldSchema.infer

export const GetdataentityfieldsSchema = type({
  acronym: 'string',
  allowGetAll: 'boolean',
  fields: type(FieldSchema).array().describe(''),
  name: 'string',
  primaryKeyType: 'string',
})

export type Getdataentityfields = typeof GetdataentityfieldsSchema.infer

export const GetversionSchema = type({ author: 'string', document: DocumentSchema, id: 'string' })

export type Getversion = typeof GetversionSchema.infer

export const ListdataentitySchema = type({
  acronym: 'string',
  allowGetAll: 'boolean',
  name: 'string',
  primaryKeyType: 'string',
})

export type Listdataentity = typeof ListdataentitySchema.infer

export const ListversionSchema = type({ date: 'string', id: 'string' })

export type Listversion = typeof ListversionSchema.infer

export const PutscorebyfieldRequestSchema = type({
  key: 'string',
  point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  until: 'string',
})

export type PutscorebyfieldRequest = typeof PutscorebyfieldRequestSchema.infer

export const PutscoresRequestSchema = type({
  field: 'string',
  key: 'string',
  point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  until: 'string',
})

export type PutscoresRequest = typeof PutscoresRequestSchema.infer

export const PutversionSchema = type({ Href: 'string', Id: 'string' })

export type Putversion = typeof PutversionSchema.infer

export const UpdateentiredocumentRequestSchema = type({
  Boolean: 'boolean',
  Currency: 'number',
  Date: 'string',
  Date_Time: 'string',
  Decimal: 'number',
  Email: 'string',
  Integer: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Long: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Percent: 'number',
  Relationship: 'string',
  Text: 'string',
  Time: 'string',
  URL: 'string',
  Varchar10: 'string',
  Varchar100: 'string',
  Varchar50: 'string',
  Varchar750: 'string',
})

export type UpdateentiredocumentRequest = typeof UpdateentiredocumentRequestSchema.infer

export const UpdatepartialdocumentRequestSchema = type({ Boolean: 'boolean' })

export type UpdatepartialdocumentRequest = typeof UpdatepartialdocumentRequestSchema.infer

export const UsingfiltersSchema = type({
  campo1: 'string',
  campo2: 'string',
  campo3: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Usingfilters = typeof UsingfiltersSchema.infer

export const ValidateDocumentbyClustersRequestSchema = type({ name: 'string', rule: 'string' })

export type ValidateDocumentbyClustersRequest = typeof ValidateDocumentbyClustersRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
