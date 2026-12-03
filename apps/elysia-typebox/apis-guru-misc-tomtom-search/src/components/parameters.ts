import { t } from 'elysia'

export const BtmRightParamsSchema = t.String()

export const CountryCodeParamsSchema = t.String()

export const CountrySecondarySubdivisionParamsSchema = t.String()

export const CountrySetParamsSchema = t.String()

export const CountrySubdivisionParamsSchema = t.String()

export const CountryTertiarySubdivisionParamsSchema = t.String()

export const CrossStreetParamsSchema = t.String()

export const ExtParamsSchema = t.UnionEnum(['json', 'jsonp', 'js', 'xml'], { default: undefined })

export const ExtendedPostalCodesForParamsSchema = t.String()

export const IdxSetParamsSchema = t.String()

export const LanguageParamsSchema = t.String()

export const LatParamsSchema = t.Number({ format: 'float' })

export const LimitParamsSchema = t.Integer({ maximum: 100, default: 10 })

export const LonParamsSchema = t.Number({ format: 'float' })

export const MaxFuzzyLevelParamsSchema = t.Integer({ minimum: 1, maximum: 4, default: 2 })

export const MinFuzzyLevelParamsSchema = t.Integer({ minimum: 1, maximum: 4, default: 1 })

export const MunicipalityParamsSchema = t.String()

export const MunicipalitySubdivisionParamsSchema = t.String()

export const OfsParamsSchema = t.Integer({ maximum: 1900, default: 0 })

export const PositionParamsSchema = t.String()

export const PostalCodeParamsSchema = t.String()

export const RadiusParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const RoutingTimeoutParamsSchema = t.Integer({ maximum: 9007199254740991, default: 4000 })

export const StoreResultParamsSchema = t.Boolean({ default: false })

export const StreetNameParamsSchema = t.String()

export const StreetNumberParamsSchema = t.String()

export const TopLeftParamsSchema = t.String()

export const TypeaheadParamsSchema = t.Boolean({ default: false })

export const VersionNumberParamsSchema = t.Literal(2)

export const ViewParamsSchema = t.UnionEnum(['Unified', 'IN', 'PK', 'IL', 'MA'], {
  default: 'Unified',
})
