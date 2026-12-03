import { t } from 'elysia'

export const CountryParamsSchema = t.UnionEnum(
  ['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'],
  { default: 'us' },
)

export const DeviceParamsSchema = t.UnionEnum(['desktop', 'mobile', 'tablet'], {
  default: 'desktop',
})

export const ErrorOn404ParamsSchema = t.Boolean({ default: false })

export const ErrorOnRedirectParamsSchema = t.Boolean({ default: false })

export const HeadersParamsSchema = t.Record(t.String(), t.String())

export const JsParamsSchema = t.Boolean({ default: true })

export const JsTimeoutParamsSchema = t.Integer({ minimum: 1, maximum: 20000, default: 2000 })

export const PostUrlParamsSchema = t.String()

export const ProxyParamsSchema = t.UnionEnum(['datacenter', 'residential'], {
  default: 'datacenter',
})

export const TimeoutParamsSchema = t.Integer({ minimum: 1, maximum: 30000, default: 10000 })

export const UrlParamsSchema = t.String()
