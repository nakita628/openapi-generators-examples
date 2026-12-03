import { t } from 'elysia'

export const DestinationModelSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
    }),
  ),
  os: t.Optional(
    t.String({ description: 'Please check the [supported OS list](#tag/OperatingSystems)' }),
  ),
  url: t.String(),
})

export const MetaTagModelSchema = t.Object({ content: t.String(), name: t.String() })

export const SnippetModelSchema = t.Object({
  id: t.String({ description: 'Please check the [supported snippets list](#tag/Snippets)' }),
  parameters: t.Optional(t.Record(t.String(), t.String())),
})

export const AliasModelSchema = t.Object({
  createdAt: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1595845801514 }),
  ),
  destinations: t.Optional(t.Array(DestinationModelSchema)),
  domainName: t.Optional(t.String({ example: 'your.domain.com' })),
  metatags: t.Optional(t.Array(MetaTagModelSchema)),
  name: t.String({ example: 'aBcDe012' }),
  snippets: t.Optional(t.Array(SnippetModelSchema)),
  updatedAt: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1595845801514 }),
  ),
})

export const ClickModelSchema = t.Object({
  alias: t.Optional(t.String()),
  aliasId: t.Optional(t.String()),
  browser: t.Optional(t.String()),
  country: t.Optional(t.String()),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  destination: t.Optional(t.String()),
  domain: t.Optional(t.String()),
  os: t.Optional(t.String()),
  referrer: t.Optional(t.String()),
  userAgent: t.Optional(t.String()),
})

export const ClickModelPgSchema = t.Object({
  accountId: t.Optional(t.String()),
  alias: t.Optional(t.String()),
  aliasId: t.Optional(t.String()),
  browser: t.Optional(t.String()),
  country: t.Optional(t.String()),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  destination: t.Optional(t.String()),
  domain: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  os: t.Optional(t.String()),
  referrer: t.Optional(t.String()),
  userAgent: t.Optional(t.String()),
})

export const ClicksFilterModelSchema = t.Object({
  aliasId: t.Optional(t.String({ example: 'aBcDe012', description: 'Alias Id' })),
  dateFrom: t.Optional(t.String({ example: '2001-05-02', description: 'date From' })),
  dateTo: t.Optional(t.String({ example: '2001-05-02', description: 'date To' })),
  domain: t.Optional(t.String({ example: 'short.fyi', description: 'Domain name' })),
  lastId: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 100, description: 'last Id' }),
  ),
})

export const CreateAliasModelSchema = t.Object({
  destinations: t.Optional(t.Array(DestinationModelSchema)),
  metatags: t.Optional(t.Array(MetaTagModelSchema)),
  snippets: t.Optional(t.Array(SnippetModelSchema)),
})

export const CreateAliasResponseModelSchema = t.Object({
  aliasName: t.Optional(t.String({ example: 'aBcDe012' })),
  domainName: t.Optional(t.String({ example: 'your.domain.com' })),
  shortUrl: t.Optional(t.String({ example: 'https://your.domain.com/aBcDe012' })),
})

export const GetAliasModelSchema = t.Object(
  {
    createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    domainName: t.Optional(t.String({ example: 'your.domain.com' })),
    name: t.Optional(t.String()),
    updatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: CreateAliasModelSchema },
)

export const GetAliasesModelSchema = t.Object({
  aliases: t.Optional(t.Array(t.String())),
  lastId: t.Optional(t.String()),
})

export const GetClicksModelSchema = t.Object({
  clicks: t.Optional(t.Array(ClickModelSchema)),
  lastId: t.Optional(t.String()),
})
