import { Schema, SchemaTransformation } from 'effect'

export const DestinationModelSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
    }),
  ),
  os: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Please check the [supported OS list](#tag/OperatingSystems)',
    }),
  ),
  url: Schema.String,
}).annotate({ identifier: 'DestinationModel' })

export type DestinationModel = Schema.Schema.Type<typeof DestinationModelSchema>

export const MetaTagModelSchema = Schema.Struct({
  content: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'MetaTagModel' })

export type MetaTagModel = Schema.Schema.Type<typeof MetaTagModelSchema>

export const SnippetModelSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Please check the [supported snippets list](#tag/Snippets)',
  }),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'SnippetModel' })

export type SnippetModel = Schema.Schema.Type<typeof SnippetModelSchema>

export const AliasModelSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1595845801514] }),
  ),
  destinations: Schema.optionalKey(Schema.Array(DestinationModelSchema)),
  domainName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] }),
  ),
  metatags: Schema.optionalKey(Schema.Array(MetaTagModelSchema)),
  name: Schema.String.annotate({ jsonSchemaExamples: ['aBcDe012'] }),
  snippets: Schema.optionalKey(Schema.Array(SnippetModelSchema)),
  updatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1595845801514] }),
  ),
}).annotate({ identifier: 'AliasModel' })

export type AliasModel = Schema.Schema.Type<typeof AliasModelSchema>

export const ClickModelSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String),
  aliasId: Schema.optionalKey(Schema.String),
  browser: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  destination: Schema.optionalKey(Schema.String),
  domain: Schema.optionalKey(Schema.String),
  os: Schema.optionalKey(Schema.String),
  referrer: Schema.optionalKey(Schema.String),
  userAgent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ClickModel' })

export type ClickModel = Schema.Schema.Type<typeof ClickModelSchema>

export const ClickModelPgSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  aliasId: Schema.optionalKey(Schema.String),
  browser: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  destination: Schema.optionalKey(Schema.String),
  domain: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  os: Schema.optionalKey(Schema.String),
  referrer: Schema.optionalKey(Schema.String),
  userAgent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ClickModelPg' })

export type ClickModelPg = Schema.Schema.Type<typeof ClickModelPgSchema>

export const ClicksFilterModelSchema = Schema.Struct({
  aliasId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alias Id', jsonSchemaExamples: ['aBcDe012'] }),
  ),
  dateFrom: Schema.optionalKey(
    Schema.String.annotate({ description: 'date From', jsonSchemaExamples: ['2001-05-02'] }),
  ),
  dateTo: Schema.optionalKey(
    Schema.String.annotate({ description: 'date To', jsonSchemaExamples: ['2001-05-02'] }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Domain name', jsonSchemaExamples: ['short.fyi'] }),
  ),
  lastId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'last Id',
      jsonSchemaExamples: [100],
    }),
  ),
}).annotate({ identifier: 'ClicksFilterModel' })

export type ClicksFilterModel = Schema.Schema.Type<typeof ClicksFilterModelSchema>

export const CreateAliasModelSchema = Schema.Struct({
  destinations: Schema.optionalKey(Schema.Array(DestinationModelSchema)),
  metatags: Schema.optionalKey(Schema.Array(MetaTagModelSchema)),
  snippets: Schema.optionalKey(Schema.Array(SnippetModelSchema)),
}).annotate({ identifier: 'CreateAliasModel' })

export type CreateAliasModel = Schema.Schema.Type<typeof CreateAliasModelSchema>

export const CreateAliasResponseModelSchema = Schema.Struct({
  aliasName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['aBcDe012'] })),
  domainName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] }),
  ),
  shortUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://your.domain.com/aBcDe012'] }),
  ),
}).annotate({ identifier: 'CreateAliasResponseModel' })

export type CreateAliasResponseModel = Schema.Schema.Type<typeof CreateAliasResponseModelSchema>

export const GetAliasModelSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    domainName: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['your.domain.com'] }),
    ),
    name: Schema.optionalKey(Schema.String),
    updatedAt: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['createdAt', 'domainName', 'name', 'updatedAt'].includes(key) ||
          Schema.is(Schema.toEncoded(CreateAliasModelSchema))(value),
      ),
    ),
  )
  .annotate({ identifier: 'GetAliasModel' })

export type GetAliasModel = Schema.Schema.Type<typeof GetAliasModelSchema>

export const GetAliasesModelSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Array(Schema.String)),
  lastId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GetAliasesModel' })

export type GetAliasesModel = Schema.Schema.Type<typeof GetAliasesModelSchema>

export const GetClicksModelSchema = Schema.Struct({
  clicks: Schema.optionalKey(Schema.Array(ClickModelSchema)),
  lastId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GetClicksModel' })

export type GetClicksModel = Schema.Schema.Type<typeof GetClicksModelSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
