import { Type, type Static } from 'typebox'

export const DestinationModelSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
      }),
    ),
    os: Type.Optional(
      Type.String({ description: 'Please check the [supported OS list](#tag/OperatingSystems)' }),
    ),
    url: Type.String(),
  },
  { ref: 'DestinationModel' },
)

export type DestinationModel = Static<typeof DestinationModelSchema>

export const MetaTagModelSchema = Type.Object(
  { content: Type.String(), name: Type.String() },
  { ref: 'MetaTagModel' },
)

export type MetaTagModel = Static<typeof MetaTagModelSchema>

export const SnippetModelSchema = Type.Object(
  {
    id: Type.String({ description: 'Please check the [supported snippets list](#tag/Snippets)' }),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'SnippetModel' },
)

export type SnippetModel = Static<typeof SnippetModelSchema>

export const AliasModelSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.Integer({ examples: [1595845801514] })),
    destinations: Type.Optional(Type.Array(DestinationModelSchema)),
    domainName: Type.Optional(Type.String({ examples: ['your.domain.com'] })),
    metatags: Type.Optional(Type.Array(MetaTagModelSchema)),
    name: Type.String({ examples: ['aBcDe012'] }),
    snippets: Type.Optional(Type.Array(SnippetModelSchema)),
    updatedAt: Type.Optional(Type.Integer({ examples: [1595845801514] })),
  },
  { ref: 'AliasModel' },
)

export type AliasModel = Static<typeof AliasModelSchema>

export const ClickModelSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    aliasId: Type.Optional(Type.String()),
    browser: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.Integer()),
    destination: Type.Optional(Type.String()),
    domain: Type.Optional(Type.String()),
    os: Type.Optional(Type.String()),
    referrer: Type.Optional(Type.String()),
    userAgent: Type.Optional(Type.String()),
  },
  { ref: 'ClickModel' },
)

export type ClickModel = Static<typeof ClickModelSchema>

export const ClickModelPgSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    aliasId: Type.Optional(Type.String()),
    browser: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.Integer()),
    destination: Type.Optional(Type.String()),
    domain: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    os: Type.Optional(Type.String()),
    referrer: Type.Optional(Type.String()),
    userAgent: Type.Optional(Type.String()),
  },
  { ref: 'ClickModelPg' },
)

export type ClickModelPg = Static<typeof ClickModelPgSchema>

export const ClicksFilterModelSchema = Type.Object(
  {
    aliasId: Type.Optional(Type.String({ description: 'Alias Id', examples: ['aBcDe012'] })),
    dateFrom: Type.Optional(Type.String({ description: 'date From', examples: ['2001-05-02'] })),
    dateTo: Type.Optional(Type.String({ description: 'date To', examples: ['2001-05-02'] })),
    domain: Type.Optional(Type.String({ description: 'Domain name', examples: ['short.fyi'] })),
    lastId: Type.Optional(Type.Integer({ description: 'last Id', examples: [100] })),
  },
  { ref: 'ClicksFilterModel' },
)

export type ClicksFilterModel = Static<typeof ClicksFilterModelSchema>

export const CreateAliasModelSchema = Type.Object(
  {
    destinations: Type.Optional(Type.Array(DestinationModelSchema)),
    metatags: Type.Optional(Type.Array(MetaTagModelSchema)),
    snippets: Type.Optional(Type.Array(SnippetModelSchema)),
  },
  { ref: 'CreateAliasModel' },
)

export type CreateAliasModel = Static<typeof CreateAliasModelSchema>

export const CreateAliasResponseModelSchema = Type.Object(
  {
    aliasName: Type.Optional(Type.String({ examples: ['aBcDe012'] })),
    domainName: Type.Optional(Type.String({ examples: ['your.domain.com'] })),
    shortUrl: Type.Optional(Type.String({ examples: ['https://your.domain.com/aBcDe012'] })),
  },
  { ref: 'CreateAliasResponseModel' },
)

export type CreateAliasResponseModel = Static<typeof CreateAliasResponseModelSchema>

export const GetAliasModelSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.Integer()),
    domainName: Type.Optional(Type.String({ examples: ['your.domain.com'] })),
    name: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.Integer()),
  },
  { ref: 'GetAliasModel', additionalProperties: CreateAliasModelSchema },
)

export type GetAliasModel = Static<typeof GetAliasModelSchema>

export const GetAliasesModelSchema = Type.Object(
  { aliases: Type.Optional(Type.Array(Type.String())), lastId: Type.Optional(Type.String()) },
  { ref: 'GetAliasesModel' },
)

export type GetAliasesModel = Static<typeof GetAliasesModelSchema>

export const GetClicksModelSchema = Type.Object(
  { clicks: Type.Optional(Type.Array(ClickModelSchema)), lastId: Type.Optional(Type.String()) },
  { ref: 'GetClicksModel' },
)

export type GetClicksModel = Static<typeof GetClicksModelSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
