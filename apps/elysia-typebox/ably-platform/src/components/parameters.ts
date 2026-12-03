import { t } from 'elysia'

export const FilterStartParamsSchema = t.String()

export const FilterLimitParamsSchema = t.Integer({ maximum: 9007199254740991, default: '100' })

export const FilterEndParamsSchema = t.String({ default: 'now' })

export const FilterDirectionParamsSchema = t.UnionEnum(['forwards', 'backwards'], {
  default: 'backwards',
})

export const ChannelIdParamsSchema = t.String()

export const KeyNameParamsSchema = t.String()

export const DeviceIdParamsSchema = t.String()

export const VersionHeaderParamsSchema = t.String()

export const ResponseFormatParamsSchema = t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], {
  default: undefined,
})
