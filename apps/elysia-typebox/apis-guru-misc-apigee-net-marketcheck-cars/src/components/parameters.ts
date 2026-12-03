import { t } from 'elysia'

export const ActiveInventoryDateRangeParamsSchema = t.String()

export const ApiKeyParamsSchema = t.String()

export const AppendApiKeyParamsSchema = t.Boolean({ default: true })

export const BaseExteriorColorParamsSchema = t.String()

export const BaseInteriorColorParamsSchema = t.String()

export const BodySubtypeParamsSchema = t.String()

export const BodyTypeParamsSchema = t.String()

export const BoostParamsSchema = t.Union([t.Literal(true), t.Literal(false)], { default: true })

export const CarCarTypeParamsSchema = t.UnionEnum(['new', 'used', 'certified'], {
  default: undefined,
})

export const CarCountryParamsSchema = t.UnionEnum(['US', 'CA', 'us', 'ca', 'all', 'ALL'], {
  default: 'US',
})

export const CarDealerIdParamsSchema = t.String()

export const CarDedupParamsSchema = t.Boolean()

export const CarIncludeFinanceParamsSchema = t.Boolean()

export const CarIncludeLeaseParamsSchema = t.Boolean()

export const CarLocationCityParamsSchema = t.String()

export const CarLocationCountyParamsSchema = t.String()

export const CarLocationLatitudeParamsSchema = t.Number({ format: 'double' })

export const CarLocationLongitudeParamsSchema = t.Number({ format: 'double' })

export const CarLocationSellerNameParamsSchema = t.String()

export const CarLocationStreetParamsSchema = t.String()

export const CarLocationZipParamsSchema = t.String()

export const CarNodedupParamsSchema = t.Boolean()

export const CarPlotParamsSchema = t.Boolean()

export const CarSellerTypeParamsSchema = t.String({ default: 'dealer' })

export const CarSourceParamsSchema = t.String()

export const CarTaxonomyVinsParamsSchema = t.String()

export const CarTypeParamsSchema = t.UnionEnum(['new', 'used'], { default: undefined })

export const CarUkCountryParamsSchema = t.UnionEnum(
  ['uk', 'england', 'scotland', 'northan ireland', 'wales'],
  { default: 'uk' },
)

export const CarVinsParamsSchema = t.String()

export const Carfax1OwnerParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const CarfaxCleanTitleParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const CityParamsSchema = t.String()

export const CityMpgRangeParamsSchema = t.String()

export const ClientFiltersParamsSchema = t.Union([t.Literal(true), t.Literal(false)], {
  default: true,
})

export const ColorParamsSchema = t.String()

export const CountryParamsSchema = t.UnionEnum(['US', 'CA', 'us', 'ca'], { default: 'US' })

export const CountyParamsSchema = t.String()

export const CylindersParamsSchema = t.String()

export const DealerIdParamsSchema = t.String()

export const DealerNameParamsSchema = t.String()

export const DealerTypeParamsSchema = t.UnionEnum(['franchise', 'independent'], {
  default: undefined,
})

export const DealershipGroupNameParamsSchema = t.String()

export const Dom180RangeParamsSchema = t.String()

export const DomActiveRangeParamsSchema = t.String()

export const DomRangeParamsSchema = t.String()

export const DoorsParamsSchema = t.String()

export const DrivetrainParamsSchema = t.String()

export const EngineParamsSchema = t.String()

export const EngineAspirationParamsSchema = t.String()

export const EngineBlockParamsSchema = t.String()

export const EngineSizeParamsSchema = t.String()

export const EngineSizeRangeParamsSchema = t.String()

export const ExcludeCertifiedParamsSchema = t.Boolean()

export const ExcludeDealerIdsParamsSchema = t.String()

export const ExcludeDealerListingsParamsSchema = t.Boolean()

export const ExcludeSourcesParamsSchema = t.String()

export const ExcludeWriteOffCategoryParamsSchema = t.String()

export const ExpiredParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const ExteriorColorParamsSchema = t.String()

export const FacetMinCountParamsSchema = t.Number({ format: 'number', default: 1 })

export const FacetSortParamsSchema = t.UnionEnum(['count', 'index'], { default: 'count' })

export const FacetsParamsSchema = t.String()

export const FcaStatusParamsSchema = t.String()

export const FinanceDownPaymentParamsSchema = t.String()

export const FinanceDownPaymentPerParamsSchema = t.String()

export const FinanceEmpParamsSchema = t.String()

export const FinanceLoanAprParamsSchema = t.String()

export const FinanceLoanTermParamsSchema = t.String()

export const FirstSeenAtMcDaysParamsSchema = t.String()

export const FirstSeenAtMcRangeParamsSchema = t.String()

export const FirstSeenAtSourceDaysParamsSchema = t.String()

export const FirstSeenAtSourceRangeParamsSchema = t.String()

export const FirstSeenDaysParamsSchema = t.String()

export const FirstSeenRangeParamsSchema = t.String()

export const FreshWaterCapacityParamsSchema = t.String()

export const FuelTypeParamsSchema = t.String()

export const GvwrParamsSchema = t.String()

export const HighValueFeaturesParamsSchema = t.String()

export const HighwayMpgRangeParamsSchema = t.String()

export const IdParamsSchema = t.String()

export const InTransitParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const IncludeNonVinListingsParamsSchema = t.Boolean({ default: false })

export const IncludeRelevantLinksParamsSchema = t.Boolean({ default: false })

export const InpathFullVinParamsSchema = t.String({ minLength: 10 })

export const InpathVrmParamsSchema = t.String()

export const InsuranceGroupParamsSchema = t.String()

export const InteriorColorParamsSchema = t.String()

export const InventoryCountRangeParamsSchema = t.String()

export const InventoryTypeParamsSchema = t.UnionEnum(['used', 'new'], { default: undefined })

export const InventoryUrlParamsSchema = t.String()

export const LastSeenDaysParamsSchema = t.String()

export const LastSeenRangeParamsSchema = t.String()

export const LatitudeParamsSchema = t.Number({ format: 'double' })

export const LeaseDownPaymentParamsSchema = t.String()

export const LeaseEmpParamsSchema = t.String()

export const LeaseTermParamsSchema = t.String()

export const ListingCountRangeParamsSchema = t.String()

export const LongitudeParamsSchema = t.Number({ format: 'double' })

export const MakeParamsSchema = t.String()

export const MatchParamsSchema = t.String()

export const MilesRangeParamsSchema = t.String()

export const MinPhotoLinksParamsSchema = t.String()

export const MinPhotoLinksCachedParamsSchema = t.String()

export const MmParamsSchema = t.String()

export const ModelParamsSchema = t.String()

export const ModelOParamsSchema = t.String()

export const MsaCodeParamsSchema = t.String()

export const MsrpRangeParamsSchema = t.String()

export const NhtsaRecallNumberParamsSchema = t.String()

export const NonDefaultCountryParamsSchema = t.UnionEnum(
  ['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'],
  { default: undefined },
)

export const NumOwnersParamsSchema = t.String()

export const NumberOfAwningsParamsSchema = t.String()

export const OwnedParamsSchema = t.Boolean()

export const PhotoLinksParamsSchema = t.Boolean()

export const PhotoLinksCachedParamsSchema = t.Boolean()

export const PostalCodeParamsSchema = t.String()

export const PowertrainTypeParamsSchema = t.String()

export const PriceChangeParamsSchema = t.UnionEnum(['positive', 'negative'], { default: undefined })

export const PriceChangeRangeParamsSchema = t.String()

export const PriceRangeParamsSchema = t.String()

export const RadiusParamsSchema = t.Integer({ format: 'int32', minimum: 0, maximum: 7000 })

export const RangeFacetsParamsSchema = t.String()

export const RankMilesRangeParamsSchema = t.String({ default: '1-' })

export const RankPriceRangeParamsSchema = t.String({ default: '1-' })

export const RowsParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  default: 10,
})

export const SearchTextParamsSchema = t.String()

export const SeatingCapacityParamsSchema = t.String()

export const SleepsParamsSchema = t.String()

export const SortByParamsSchema = t.String()

export const SortOrderParamsSchema = t.UnionEnum(['asc', 'desc', 'ASC', 'DESC'], {
  default: undefined,
})

export const SourceParamsSchema = t.String()

export const StartParamsSchema = t.Integer({
  format: 'int32',
  minimum: 0,
  maximum: 2147483647,
  default: 0,
})

export const StateParamsSchema = t.String()

export const StatsParamsSchema = t.String()

export const StockNoParamsSchema = t.String()

export const TransmissionParamsSchema = t.String()

export const TrimParamsSchema = t.String()

export const TrimOParamsSchema = t.String()

export const TrimRParamsSchema = t.String()

export const UkCityMpgRangeParamsSchema = t.String()

export const UkCombinedMpgRangeParamsSchema = t.String()

export const UkHighwayMpgRangeParamsSchema = t.String()

export const UvcIdParamsSchema = t.String()

export const VariantParamsSchema = t.String()

export const VehicleTypeParamsSchema = t.String()

export const VinParamsSchema = t.String()

export const VrmParamsSchema = t.String()

export const WriteOffCategoryParamsSchema = t.String()

export const YearParamsSchema = t.String({ minLength: 4 })

export const YearRangeParamsSchema = t.String()

export const YmmParamsSchema = t.String()

export const YmmtParamsSchema = t.String()

export const ZipParamsSchema = t.String()
