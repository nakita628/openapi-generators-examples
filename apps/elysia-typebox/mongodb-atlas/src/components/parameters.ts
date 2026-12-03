import { t } from 'elysia'

export const CollectionNameParamsSchema = t.String({ example: 'mycoll' })

export const DatabaseNameParamsSchema = t.String({ example: 'mydb' })

export const EndParamsSchema = t.Date()

export const EnvelopeParamsSchema = t.Boolean({ default: false })

export const FederationSettingsIdParamsSchema = t.String({
  pattern: '^([a-f0-9]{24})$',
  example: '55fa922fb343282757d9554e',
})

export const GranularityParamsSchema = t.String({ example: 'PT1M' })

export const GroupIdParamsSchema = t.String({
  pattern: '^([a-f0-9]{24})$',
  example: '32b6e34b3d91647abb20e7b8',
})

export const IdentityProviderIdParamsSchema = t.String({
  pattern: '^([a-f0-9]{20})$',
  example: 'c2777a9eca931f29fc2f',
})

export const IncludeCountParamsSchema = t.Boolean({ default: true })

export const IndexNameParamsSchema = t.String({ example: 'myindex' })

export const ItemsPerPageParamsSchema = t.Integer({ minimum: 1, maximum: 500, default: 100 })

export const LiveMigrationIdParamsSchema = t.String({
  pattern: '^([a-f0-9]{24})$',
  example: '6296fb4c7c7aa997cf94e9a8',
})

export const OrgIdParamsSchema = t.String({
  pattern: '^([a-f0-9]{24})$',
  example: '4888442a3354817a7320eb61',
})

export const PageNumParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })

export const PeriodParamsSchema = t.String({ example: 'PT10H' })

export const PrettyParamsSchema = t.Boolean({
  externalDocs: { description: 'Prettyprint', url: 'https://en.wikipedia.org/wiki/Prettyprint' },
  default: false,
})

export const ProcessIdParamsSchema = t.String({
  pattern:
    '^([0-9]{1,3}\\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\\.){1,10}[a-z]+)?(\\:[0-9]{4,5})$',
  example: 'my.host.name.com:27017',
})

export const SandboxConfigIdParamsSchema = t.String({
  pattern: '^([a-f0-9]{24})$',
  example: '507f1f77bcf86cd799439011',
})

export const StartParamsSchema = t.Date()
