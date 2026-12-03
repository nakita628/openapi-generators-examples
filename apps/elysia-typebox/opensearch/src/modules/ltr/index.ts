import { Elysia } from 'elysia'
import {
  CommonAggregationsAdjacencyMatrixAggregateSchema,
  CommonAggregationsAdjacencyMatrixBucketSchema,
  CommonAggregationsAggregateSchema,
  CommonAggregationsAggregateBaseSchema,
  CommonAggregationsArrayPercentilesItemSchema,
  CommonAggregationsAutoDateHistogramAggregateSchema,
  CommonAggregationsAvgAggregateSchema,
  CommonAggregationsBoxPlotAggregateSchema,
  CommonAggregationsBucketMetricValueAggregateSchema,
  CommonAggregationsBucketsSchema,
  CommonAggregationsCardinalityAggregateSchema,
  CommonAggregationsChildrenAggregateSchema,
  CommonAggregationsCompositeAggregateSchema,
  CommonAggregationsCompositeAggregateKeySchema,
  CommonAggregationsCompositeBucketSchema,
  CommonAggregationsCumulativeCardinalityAggregateSchema,
  CommonAggregationsDateHistogramAggregateSchema,
  CommonAggregationsDateHistogramBucketSchema,
  CommonAggregationsDateRangeAggregateSchema,
  CommonAggregationsDerivativeAggregateSchema,
  CommonAggregationsDoubleTermsAggregateSchema,
  CommonAggregationsDoubleTermsBucketSchema,
  CommonAggregationsExtendedStatsAggregateSchema,
  CommonAggregationsExtendedStatsAggregateBaseSchema,
  CommonAggregationsExtendedStatsBucketAggregateSchema,
  CommonAggregationsFilterAggregateSchema,
  CommonAggregationsFiltersAggregateSchema,
  CommonAggregationsFiltersBucketSchema,
  CommonAggregationsGeoBoundsAggregateSchema,
  CommonAggregationsGeoCentroidAggregateSchema,
  CommonAggregationsGeoDistanceAggregateSchema,
  CommonAggregationsGeoHashGridAggregateSchema,
  CommonAggregationsGeoHashGridBucketSchema,
  CommonAggregationsGeoTileGridAggregateSchema,
  CommonAggregationsGeoTileGridBucketSchema,
  CommonAggregationsGlobalAggregateSchema,
  CommonAggregationsHdrPercentileRanksAggregateSchema,
  CommonAggregationsHdrPercentilesAggregateSchema,
  CommonAggregationsHistogramAggregateSchema,
  CommonAggregationsHistogramBucketSchema,
  CommonAggregationsIpRangeAggregateSchema,
  CommonAggregationsIpRangeBucketSchema,
  CommonAggregationsKeyedPercentilesSchema,
  CommonAggregationsLongRareTermsAggregateSchema,
  CommonAggregationsLongRareTermsBucketSchema,
  CommonAggregationsLongTermsAggregateSchema,
  CommonAggregationsLongTermsBucketSchema,
  CommonAggregationsLongTermsBucketKeySchema,
  CommonAggregationsMatrixStatsAggregateSchema,
  CommonAggregationsMatrixStatsFieldsSchema,
  CommonAggregationsMaxAggregateSchema,
  CommonAggregationsMedianAbsoluteDeviationAggregateSchema,
  CommonAggregationsMinAggregateSchema,
  CommonAggregationsMissingAggregateSchema,
  CommonAggregationsMultiBucketAggregateBaseSchema,
  CommonAggregationsMultiBucketAggregateBaseAdjacencyMatrixBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseCompositeBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseDateHistogramBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseFiltersBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseGeoHashGridBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseGeoTileGridBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseHistogramBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseIpRangeBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseLongRareTermsBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseRangeBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseStringRareTermsBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseVariableWidthHistogramBucketSchema,
  CommonAggregationsMultiBucketAggregateBaseVoidSchema,
  CommonAggregationsMultiBucketBaseSchema,
  CommonAggregationsMultiTermsAggregateSchema,
  CommonAggregationsMultiTermsBucketSchema,
  CommonAggregationsNestedAggregateSchema,
  CommonAggregationsParentAggregateSchema,
  CommonAggregationsPercentilesSchema,
  CommonAggregationsPercentilesAggregateBaseSchema,
  CommonAggregationsPercentilesBucketAggregateSchema,
  CommonAggregationsRangeAggregateSchema,
  CommonAggregationsRangeAggregateBaseSchema,
  CommonAggregationsRangeBucketSchema,
  CommonAggregationsRateAggregateSchema,
  CommonAggregationsReverseNestedAggregateSchema,
  CommonAggregationsSamplerAggregateSchema,
  CommonAggregationsScriptedMetricAggregateSchema,
  CommonAggregationsSignificantLongTermsAggregateSchema,
  CommonAggregationsSignificantLongTermsBucketSchema,
  CommonAggregationsSignificantStringTermsAggregateSchema,
  CommonAggregationsSignificantStringTermsBucketSchema,
  CommonAggregationsSignificantTermsAggregateBaseSchema,
  CommonAggregationsSignificantTermsAggregateBaseSignificantLongTermsBucketSchema,
  CommonAggregationsSignificantTermsAggregateBaseSignificantStringTermsBucketSchema,
  CommonAggregationsSignificantTermsAggregateBaseVoidSchema,
  CommonAggregationsSignificantTermsBucketBaseSchema,
  CommonAggregationsSimpleValueAggregateSchema,
  CommonAggregationsSingleBucketAggregateBaseSchema,
  CommonAggregationsSingleMetricAggregateBaseSchema,
  CommonAggregationsStandardDeviationBoundsSchema,
  CommonAggregationsStandardDeviationBoundsAsStringSchema,
  CommonAggregationsStatsAggregateSchema,
  CommonAggregationsStatsAggregateBaseSchema,
  CommonAggregationsStatsBucketAggregateSchema,
  CommonAggregationsStringRareTermsAggregateSchema,
  CommonAggregationsStringRareTermsBucketSchema,
  CommonAggregationsStringTermsAggregateSchema,
  CommonAggregationsStringTermsBucketSchema,
  CommonAggregationsSumAggregateSchema,
  CommonAggregationsTBucketSchema,
  CommonAggregationsTDigestPercentileRanksAggregateSchema,
  CommonAggregationsTDigestPercentilesAggregateSchema,
  CommonAggregationsTTestAggregateSchema,
  CommonAggregationsTermsAggregateBaseSchema,
  CommonAggregationsTermsAggregateBaseDoubleTermsBucketSchema,
  CommonAggregationsTermsAggregateBaseLongTermsBucketSchema,
  CommonAggregationsTermsAggregateBaseMultiTermsBucketSchema,
  CommonAggregationsTermsAggregateBaseStringTermsBucketSchema,
  CommonAggregationsTermsAggregateBaseUnsignedLongTermsBucketSchema,
  CommonAggregationsTermsAggregateBaseVoidSchema,
  CommonAggregationsTermsBucketBaseSchema,
  CommonAggregationsTopHitsAggregateSchema,
  CommonAggregationsUnmappedRareTermsAggregateSchema,
  CommonAggregationsUnmappedSignificantTermsAggregateSchema,
  CommonAggregationsUnmappedTermsAggregateSchema,
  CommonAggregationsUnsignedLongTermsAggregateSchema,
  CommonAggregationsUnsignedLongTermsBucketSchema,
  CommonAggregationsValueCountAggregateSchema,
  CommonAggregationsVariableWidthHistogramAggregateSchema,
  CommonAggregationsVariableWidthHistogramBucketSchema,
  CommonAggregationsWeightedAvgAggregateSchema,
  CommonClusterStatisticsSchema,
  CommonCoordsGeoBoundsSchema,
  CommonDurationLargeSchema,
  CommonErrorCauseSchema,
  CommonErrorResponseBaseSchema,
  CommonFieldSchema,
  CommonFieldValueSchema,
  CommonGeoBoundsSchema,
  CommonGeoHashSchema,
  CommonGeoHashLocationSchema,
  CommonGeoLocationSchema,
  CommonGeoTileSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonLatLonGeoLocationSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonNodeStatisticsSchema,
  CommonPhaseTookSchema,
  CommonResultSchema,
  CommonRoutingSchema,
  CommonScrollIdSchema,
  CommonSequenceNumberSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonSortResultsSchema,
  CommonStringOrStringArraySchema,
  CommonTopLeftBottomRightGeoBoundsSchema,
  CommonTopRightBottomLeftGeoBoundsSchema,
  CommonTypeSchema,
  CommonUnitMillisSchema,
  CommonUnitNanosSchema,
  CommonVersionNumberSchema,
  CommonVoidSchema,
  CommonWktGeoBoundsSchema,
  CommonWriteResponseBaseSchema,
  CommonUintSchema,
  CoreExplainExplanationSchema,
  CoreSearchAggregationBreakdownSchema,
  CoreSearchAggregationProfileSchema,
  CoreSearchAggregationProfileDebugSchema,
  CoreSearchAggregationProfileDelegateDebugSchema,
  CoreSearchAggregationProfileDelegateDebugFilterSchema,
  CoreSearchCollectorSchema,
  CoreSearchCompletionSuggestSchema,
  CoreSearchCompletionSuggestOptionSchema,
  CoreSearchContextSchema,
  CoreSearchFetchProfileSchema,
  CoreSearchFetchProfileBreakdownSchema,
  CoreSearchFetchProfileDebugSchema,
  CoreSearchHitSchema,
  CoreSearchHitsMetadataSchema,
  CoreSearchHitsMetadataJsonValueSchema,
  CoreSearchInnerHitsResultSchema,
  CoreSearchNestedIdentitySchema,
  CoreSearchPhraseSuggestSchema,
  CoreSearchPhraseSuggestOptionSchema,
  CoreSearchProcessorExecutionDetailSchema,
  CoreSearchProfileSchema,
  CoreSearchQueryBreakdownSchema,
  CoreSearchQueryProfileSchema,
  CoreSearchSearchProfileSchema,
  CoreSearchSearchResultSchema,
  CoreSearchSearchResultJsonValueSchema,
  CoreSearchShardProfileSchema,
  CoreSearchSuggestSchema,
  CoreSearchSuggestBaseSchema,
  CoreSearchTDocumentSchema,
  CoreSearchTermSuggestSchema,
  CoreSearchTermSuggestOptionSchema,
  CoreSearchTotalHitsSchema,
  CoreSearchTotalHitsRelationSchema,
  LtrCommonAcknowledgedResponseSchema,
  LtrCommonCacheAllStatsSchema,
  LtrCommonCacheItemStatsSchema,
  LtrCommonCacheStatsResponseSchema,
  LtrCommonListStoresResponseSchema,
  LtrCommonNodeDetailsSchema,
  LtrCommonNodeStatsDetailsSchema,
  LtrCommonNotFoundResponseSchema,
  LtrCommonStoreDetailsSchema,
  LtrCommonStoreExistsResponseSchema,
} from '../../components/schemas'
import { LtrModel } from './model'

export const ltr = new Elysia()
  .model({
    CommonAggregationsAdjacencyMatrixAggregate: CommonAggregationsAdjacencyMatrixAggregateSchema,
    CommonAggregationsAdjacencyMatrixBucket: CommonAggregationsAdjacencyMatrixBucketSchema,
    CommonAggregationsAggregate: CommonAggregationsAggregateSchema,
    CommonAggregationsAggregateBase: CommonAggregationsAggregateBaseSchema,
    CommonAggregationsArrayPercentilesItem: CommonAggregationsArrayPercentilesItemSchema,
    CommonAggregationsAutoDateHistogramAggregate:
      CommonAggregationsAutoDateHistogramAggregateSchema,
    CommonAggregationsAvgAggregate: CommonAggregationsAvgAggregateSchema,
    CommonAggregationsBoxPlotAggregate: CommonAggregationsBoxPlotAggregateSchema,
    CommonAggregationsBucketMetricValueAggregate:
      CommonAggregationsBucketMetricValueAggregateSchema,
    CommonAggregationsBuckets: CommonAggregationsBucketsSchema,
    CommonAggregationsCardinalityAggregate: CommonAggregationsCardinalityAggregateSchema,
    CommonAggregationsChildrenAggregate: CommonAggregationsChildrenAggregateSchema,
    CommonAggregationsCompositeAggregate: CommonAggregationsCompositeAggregateSchema,
    CommonAggregationsCompositeAggregateKey: CommonAggregationsCompositeAggregateKeySchema,
    CommonAggregationsCompositeBucket: CommonAggregationsCompositeBucketSchema,
    CommonAggregationsCumulativeCardinalityAggregate:
      CommonAggregationsCumulativeCardinalityAggregateSchema,
    CommonAggregationsDateHistogramAggregate: CommonAggregationsDateHistogramAggregateSchema,
    CommonAggregationsDateHistogramBucket: CommonAggregationsDateHistogramBucketSchema,
    CommonAggregationsDateRangeAggregate: CommonAggregationsDateRangeAggregateSchema,
    CommonAggregationsDerivativeAggregate: CommonAggregationsDerivativeAggregateSchema,
    CommonAggregationsDoubleTermsAggregate: CommonAggregationsDoubleTermsAggregateSchema,
    CommonAggregationsDoubleTermsBucket: CommonAggregationsDoubleTermsBucketSchema,
    CommonAggregationsExtendedStatsAggregate: CommonAggregationsExtendedStatsAggregateSchema,
    CommonAggregationsExtendedStatsAggregateBase:
      CommonAggregationsExtendedStatsAggregateBaseSchema,
    CommonAggregationsExtendedStatsBucketAggregate:
      CommonAggregationsExtendedStatsBucketAggregateSchema,
    CommonAggregationsFilterAggregate: CommonAggregationsFilterAggregateSchema,
    CommonAggregationsFiltersAggregate: CommonAggregationsFiltersAggregateSchema,
    CommonAggregationsFiltersBucket: CommonAggregationsFiltersBucketSchema,
    CommonAggregationsGeoBoundsAggregate: CommonAggregationsGeoBoundsAggregateSchema,
    CommonAggregationsGeoCentroidAggregate: CommonAggregationsGeoCentroidAggregateSchema,
    CommonAggregationsGeoDistanceAggregate: CommonAggregationsGeoDistanceAggregateSchema,
    CommonAggregationsGeoHashGridAggregate: CommonAggregationsGeoHashGridAggregateSchema,
    CommonAggregationsGeoHashGridBucket: CommonAggregationsGeoHashGridBucketSchema,
    CommonAggregationsGeoTileGridAggregate: CommonAggregationsGeoTileGridAggregateSchema,
    CommonAggregationsGeoTileGridBucket: CommonAggregationsGeoTileGridBucketSchema,
    CommonAggregationsGlobalAggregate: CommonAggregationsGlobalAggregateSchema,
    CommonAggregationsHdrPercentileRanksAggregate:
      CommonAggregationsHdrPercentileRanksAggregateSchema,
    CommonAggregationsHdrPercentilesAggregate: CommonAggregationsHdrPercentilesAggregateSchema,
    CommonAggregationsHistogramAggregate: CommonAggregationsHistogramAggregateSchema,
    CommonAggregationsHistogramBucket: CommonAggregationsHistogramBucketSchema,
    CommonAggregationsIpRangeAggregate: CommonAggregationsIpRangeAggregateSchema,
    CommonAggregationsIpRangeBucket: CommonAggregationsIpRangeBucketSchema,
    CommonAggregationsKeyedPercentiles: CommonAggregationsKeyedPercentilesSchema,
    CommonAggregationsLongRareTermsAggregate: CommonAggregationsLongRareTermsAggregateSchema,
    CommonAggregationsLongRareTermsBucket: CommonAggregationsLongRareTermsBucketSchema,
    CommonAggregationsLongTermsAggregate: CommonAggregationsLongTermsAggregateSchema,
    CommonAggregationsLongTermsBucket: CommonAggregationsLongTermsBucketSchema,
    CommonAggregationsLongTermsBucketKey: CommonAggregationsLongTermsBucketKeySchema,
    CommonAggregationsMatrixStatsAggregate: CommonAggregationsMatrixStatsAggregateSchema,
    CommonAggregationsMatrixStatsFields: CommonAggregationsMatrixStatsFieldsSchema,
    CommonAggregationsMaxAggregate: CommonAggregationsMaxAggregateSchema,
    CommonAggregationsMedianAbsoluteDeviationAggregate:
      CommonAggregationsMedianAbsoluteDeviationAggregateSchema,
    CommonAggregationsMinAggregate: CommonAggregationsMinAggregateSchema,
    CommonAggregationsMissingAggregate: CommonAggregationsMissingAggregateSchema,
    CommonAggregationsMultiBucketAggregateBase: CommonAggregationsMultiBucketAggregateBaseSchema,
    CommonAggregationsMultiBucketAggregateBaseAdjacencyMatrixBucket:
      CommonAggregationsMultiBucketAggregateBaseAdjacencyMatrixBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseCompositeBucket:
      CommonAggregationsMultiBucketAggregateBaseCompositeBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseDateHistogramBucket:
      CommonAggregationsMultiBucketAggregateBaseDateHistogramBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseFiltersBucket:
      CommonAggregationsMultiBucketAggregateBaseFiltersBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseGeoHashGridBucket:
      CommonAggregationsMultiBucketAggregateBaseGeoHashGridBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseGeoTileGridBucket:
      CommonAggregationsMultiBucketAggregateBaseGeoTileGridBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseHistogramBucket:
      CommonAggregationsMultiBucketAggregateBaseHistogramBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseIpRangeBucket:
      CommonAggregationsMultiBucketAggregateBaseIpRangeBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseLongRareTermsBucket:
      CommonAggregationsMultiBucketAggregateBaseLongRareTermsBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseRangeBucket:
      CommonAggregationsMultiBucketAggregateBaseRangeBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseStringRareTermsBucket:
      CommonAggregationsMultiBucketAggregateBaseStringRareTermsBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseVariableWidthHistogramBucket:
      CommonAggregationsMultiBucketAggregateBaseVariableWidthHistogramBucketSchema,
    CommonAggregationsMultiBucketAggregateBaseVoid:
      CommonAggregationsMultiBucketAggregateBaseVoidSchema,
    CommonAggregationsMultiBucketBase: CommonAggregationsMultiBucketBaseSchema,
    CommonAggregationsMultiTermsAggregate: CommonAggregationsMultiTermsAggregateSchema,
    CommonAggregationsMultiTermsBucket: CommonAggregationsMultiTermsBucketSchema,
    CommonAggregationsNestedAggregate: CommonAggregationsNestedAggregateSchema,
    CommonAggregationsParentAggregate: CommonAggregationsParentAggregateSchema,
    CommonAggregationsPercentiles: CommonAggregationsPercentilesSchema,
    CommonAggregationsPercentilesAggregateBase: CommonAggregationsPercentilesAggregateBaseSchema,
    CommonAggregationsPercentilesBucketAggregate:
      CommonAggregationsPercentilesBucketAggregateSchema,
    CommonAggregationsRangeAggregate: CommonAggregationsRangeAggregateSchema,
    CommonAggregationsRangeAggregateBase: CommonAggregationsRangeAggregateBaseSchema,
    CommonAggregationsRangeBucket: CommonAggregationsRangeBucketSchema,
    CommonAggregationsRateAggregate: CommonAggregationsRateAggregateSchema,
    CommonAggregationsReverseNestedAggregate: CommonAggregationsReverseNestedAggregateSchema,
    CommonAggregationsSamplerAggregate: CommonAggregationsSamplerAggregateSchema,
    CommonAggregationsScriptedMetricAggregate: CommonAggregationsScriptedMetricAggregateSchema,
    CommonAggregationsSignificantLongTermsAggregate:
      CommonAggregationsSignificantLongTermsAggregateSchema,
    CommonAggregationsSignificantLongTermsBucket:
      CommonAggregationsSignificantLongTermsBucketSchema,
    CommonAggregationsSignificantStringTermsAggregate:
      CommonAggregationsSignificantStringTermsAggregateSchema,
    CommonAggregationsSignificantStringTermsBucket:
      CommonAggregationsSignificantStringTermsBucketSchema,
    CommonAggregationsSignificantTermsAggregateBase:
      CommonAggregationsSignificantTermsAggregateBaseSchema,
    CommonAggregationsSignificantTermsAggregateBaseSignificantLongTermsBucket:
      CommonAggregationsSignificantTermsAggregateBaseSignificantLongTermsBucketSchema,
    CommonAggregationsSignificantTermsAggregateBaseSignificantStringTermsBucket:
      CommonAggregationsSignificantTermsAggregateBaseSignificantStringTermsBucketSchema,
    CommonAggregationsSignificantTermsAggregateBaseVoid:
      CommonAggregationsSignificantTermsAggregateBaseVoidSchema,
    CommonAggregationsSignificantTermsBucketBase:
      CommonAggregationsSignificantTermsBucketBaseSchema,
    CommonAggregationsSimpleValueAggregate: CommonAggregationsSimpleValueAggregateSchema,
    CommonAggregationsSingleBucketAggregateBase: CommonAggregationsSingleBucketAggregateBaseSchema,
    CommonAggregationsSingleMetricAggregateBase: CommonAggregationsSingleMetricAggregateBaseSchema,
    CommonAggregationsStandardDeviationBounds: CommonAggregationsStandardDeviationBoundsSchema,
    CommonAggregationsStandardDeviationBoundsAsString:
      CommonAggregationsStandardDeviationBoundsAsStringSchema,
    CommonAggregationsStatsAggregate: CommonAggregationsStatsAggregateSchema,
    CommonAggregationsStatsAggregateBase: CommonAggregationsStatsAggregateBaseSchema,
    CommonAggregationsStatsBucketAggregate: CommonAggregationsStatsBucketAggregateSchema,
    CommonAggregationsStringRareTermsAggregate: CommonAggregationsStringRareTermsAggregateSchema,
    CommonAggregationsStringRareTermsBucket: CommonAggregationsStringRareTermsBucketSchema,
    CommonAggregationsStringTermsAggregate: CommonAggregationsStringTermsAggregateSchema,
    CommonAggregationsStringTermsBucket: CommonAggregationsStringTermsBucketSchema,
    CommonAggregationsSumAggregate: CommonAggregationsSumAggregateSchema,
    CommonAggregationsTBucket: CommonAggregationsTBucketSchema,
    CommonAggregationsTDigestPercentileRanksAggregate:
      CommonAggregationsTDigestPercentileRanksAggregateSchema,
    CommonAggregationsTDigestPercentilesAggregate:
      CommonAggregationsTDigestPercentilesAggregateSchema,
    CommonAggregationsTTestAggregate: CommonAggregationsTTestAggregateSchema,
    CommonAggregationsTermsAggregateBase: CommonAggregationsTermsAggregateBaseSchema,
    CommonAggregationsTermsAggregateBaseDoubleTermsBucket:
      CommonAggregationsTermsAggregateBaseDoubleTermsBucketSchema,
    CommonAggregationsTermsAggregateBaseLongTermsBucket:
      CommonAggregationsTermsAggregateBaseLongTermsBucketSchema,
    CommonAggregationsTermsAggregateBaseMultiTermsBucket:
      CommonAggregationsTermsAggregateBaseMultiTermsBucketSchema,
    CommonAggregationsTermsAggregateBaseStringTermsBucket:
      CommonAggregationsTermsAggregateBaseStringTermsBucketSchema,
    CommonAggregationsTermsAggregateBaseUnsignedLongTermsBucket:
      CommonAggregationsTermsAggregateBaseUnsignedLongTermsBucketSchema,
    CommonAggregationsTermsAggregateBaseVoid: CommonAggregationsTermsAggregateBaseVoidSchema,
    CommonAggregationsTermsBucketBase: CommonAggregationsTermsBucketBaseSchema,
    CommonAggregationsTopHitsAggregate: CommonAggregationsTopHitsAggregateSchema,
    CommonAggregationsUnmappedRareTermsAggregate:
      CommonAggregationsUnmappedRareTermsAggregateSchema,
    CommonAggregationsUnmappedSignificantTermsAggregate:
      CommonAggregationsUnmappedSignificantTermsAggregateSchema,
    CommonAggregationsUnmappedTermsAggregate: CommonAggregationsUnmappedTermsAggregateSchema,
    CommonAggregationsUnsignedLongTermsAggregate:
      CommonAggregationsUnsignedLongTermsAggregateSchema,
    CommonAggregationsUnsignedLongTermsBucket: CommonAggregationsUnsignedLongTermsBucketSchema,
    CommonAggregationsValueCountAggregate: CommonAggregationsValueCountAggregateSchema,
    CommonAggregationsVariableWidthHistogramAggregate:
      CommonAggregationsVariableWidthHistogramAggregateSchema,
    CommonAggregationsVariableWidthHistogramBucket:
      CommonAggregationsVariableWidthHistogramBucketSchema,
    CommonAggregationsWeightedAvgAggregate: CommonAggregationsWeightedAvgAggregateSchema,
    CommonClusterStatistics: CommonClusterStatisticsSchema,
    CommonCoordsGeoBounds: CommonCoordsGeoBoundsSchema,
    CommonDurationLarge: CommonDurationLargeSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonErrorResponseBase: CommonErrorResponseBaseSchema,
    CommonField: CommonFieldSchema,
    CommonFieldValue: CommonFieldValueSchema,
    CommonGeoBounds: CommonGeoBoundsSchema,
    CommonGeoHash: CommonGeoHashSchema,
    CommonGeoHashLocation: CommonGeoHashLocationSchema,
    CommonGeoLocation: CommonGeoLocationSchema,
    CommonGeoTile: CommonGeoTileSchema,
    CommonId: CommonIdSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonLatLonGeoLocation: CommonLatLonGeoLocationSchema,
    CommonMetadata: CommonMetadataSchema,
    CommonName: CommonNameSchema,
    CommonNodeStatistics: CommonNodeStatisticsSchema,
    CommonPhaseTook: CommonPhaseTookSchema,
    CommonResult: CommonResultSchema,
    CommonRouting: CommonRoutingSchema,
    CommonScrollId: CommonScrollIdSchema,
    CommonSequenceNumber: CommonSequenceNumberSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonSortResults: CommonSortResultsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonTopLeftBottomRightGeoBounds: CommonTopLeftBottomRightGeoBoundsSchema,
    CommonTopRightBottomLeftGeoBounds: CommonTopRightBottomLeftGeoBoundsSchema,
    CommonType: CommonTypeSchema,
    CommonUnitMillis: CommonUnitMillisSchema,
    CommonUnitNanos: CommonUnitNanosSchema,
    CommonVersionNumber: CommonVersionNumberSchema,
    CommonVoid: CommonVoidSchema,
    CommonWktGeoBounds: CommonWktGeoBoundsSchema,
    CommonWriteResponseBase: CommonWriteResponseBaseSchema,
    CommonUint: CommonUintSchema,
    CoreExplainExplanation: CoreExplainExplanationSchema,
    CoreSearchAggregationBreakdown: CoreSearchAggregationBreakdownSchema,
    CoreSearchAggregationProfile: CoreSearchAggregationProfileSchema,
    CoreSearchAggregationProfileDebug: CoreSearchAggregationProfileDebugSchema,
    CoreSearchAggregationProfileDelegateDebug: CoreSearchAggregationProfileDelegateDebugSchema,
    CoreSearchAggregationProfileDelegateDebugFilter:
      CoreSearchAggregationProfileDelegateDebugFilterSchema,
    CoreSearchCollector: CoreSearchCollectorSchema,
    CoreSearchCompletionSuggest: CoreSearchCompletionSuggestSchema,
    CoreSearchCompletionSuggestOption: CoreSearchCompletionSuggestOptionSchema,
    CoreSearchContext: CoreSearchContextSchema,
    CoreSearchFetchProfile: CoreSearchFetchProfileSchema,
    CoreSearchFetchProfileBreakdown: CoreSearchFetchProfileBreakdownSchema,
    CoreSearchFetchProfileDebug: CoreSearchFetchProfileDebugSchema,
    CoreSearchHit: CoreSearchHitSchema,
    CoreSearchHitsMetadata: CoreSearchHitsMetadataSchema,
    CoreSearchHitsMetadataJsonValue: CoreSearchHitsMetadataJsonValueSchema,
    CoreSearchInnerHitsResult: CoreSearchInnerHitsResultSchema,
    CoreSearchNestedIdentity: CoreSearchNestedIdentitySchema,
    CoreSearchPhraseSuggest: CoreSearchPhraseSuggestSchema,
    CoreSearchPhraseSuggestOption: CoreSearchPhraseSuggestOptionSchema,
    CoreSearchProcessorExecutionDetail: CoreSearchProcessorExecutionDetailSchema,
    CoreSearchProfile: CoreSearchProfileSchema,
    CoreSearchQueryBreakdown: CoreSearchQueryBreakdownSchema,
    CoreSearchQueryProfile: CoreSearchQueryProfileSchema,
    CoreSearchSearchProfile: CoreSearchSearchProfileSchema,
    CoreSearchSearchResult: CoreSearchSearchResultSchema,
    CoreSearchSearchResultJsonValue: CoreSearchSearchResultJsonValueSchema,
    CoreSearchShardProfile: CoreSearchShardProfileSchema,
    CoreSearchSuggest: CoreSearchSuggestSchema,
    CoreSearchSuggestBase: CoreSearchSuggestBaseSchema,
    CoreSearchTDocument: CoreSearchTDocumentSchema,
    CoreSearchTermSuggest: CoreSearchTermSuggestSchema,
    CoreSearchTermSuggestOption: CoreSearchTermSuggestOptionSchema,
    CoreSearchTotalHits: CoreSearchTotalHitsSchema,
    CoreSearchTotalHitsRelation: CoreSearchTotalHitsRelationSchema,
    LtrCommonAcknowledgedResponse: LtrCommonAcknowledgedResponseSchema,
    LtrCommonCacheAllStats: LtrCommonCacheAllStatsSchema,
    LtrCommonCacheItemStats: LtrCommonCacheItemStatsSchema,
    LtrCommonCacheStatsResponse: LtrCommonCacheStatsResponseSchema,
    LtrCommonListStoresResponse: LtrCommonListStoresResponseSchema,
    LtrCommonNodeDetails: LtrCommonNodeDetailsSchema,
    LtrCommonNodeStatsDetails: LtrCommonNodeStatsDetailsSchema,
    LtrCommonNotFoundResponse: LtrCommonNotFoundResponseSchema,
    LtrCommonStoreDetails: LtrCommonStoreDetailsSchema,
    LtrCommonStoreExistsResponse: LtrCommonStoreExistsResponseSchema,
  })
  .get('/_ltr', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrListStores0Query,
    response: { 200: 'LtrCommonListStoresResponse' },
    detail: {
      tags: [],
      description: 'Lists all available feature stores.',
      operationId: 'ltr.list_stores.0',
    },
  })
  .put('/_ltr', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrCreateDefaultStore0Query,
    response: { 200: 'LtrCommonAcknowledgedResponse' },
    detail: {
      tags: [],
      description: 'Creates the default feature store.',
      operationId: 'ltr.create_default_store.0',
    },
  })
  .delete('/_ltr', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrDeleteDefaultStore0Query,
    response: { 200: 'LtrCommonAcknowledgedResponse' },
    detail: {
      tags: [],
      description: 'Deletes the default feature store.',
      operationId: 'ltr.delete_default_store.0',
    },
  })
  .get('/_ltr/_cachestats', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrCacheStats0Query,
    response: { 200: 'LtrCommonCacheStatsResponse' },
    detail: {
      tags: [],
      description: 'Retrieves cache statistics for all feature stores.',
      operationId: 'ltr.cache_stats.0',
    },
  })
  .post('/_ltr/_clearcache', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrClearCache0Query,
    response: { 200: 'LtrCommonAcknowledgedResponse' },
    detail: { tags: [], description: 'Clears the store caches.', operationId: 'ltr.clear_cache.0' },
  })
  .get('/_ltr/_feature', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrSearchFeatures0Query,
    response: { 200: LtrModel.ltrSearchFeatures0Response200 },
    detail: {
      tags: [],
      description: 'Search for features in a feature store.',
      operationId: 'ltr.search_features.0',
    },
  })
  .get('/_ltr/_feature/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetFeature0Params,
    query: LtrModel.ltrGetFeature0Query,
    response: { 200: LtrModel.ltrGetFeature0Response200, 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Get a feature from the default feature store.',
      operationId: 'ltr.get_feature.0',
    },
  })
  .put('/_ltr/_feature/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateFeature0Params,
    query: LtrModel.ltrCreateFeature0Query,
    body: LtrModel.ltrCreateFeature0Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create or update a feature in the default feature store.',
      operationId: 'ltr.create_feature.0',
    },
  })
  .post('/_ltr/_feature/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrUpdateFeature0Params,
    query: LtrModel.ltrUpdateFeature0Query,
    body: LtrModel.ltrUpdateFeature0Body,
    response: {
      200: 'CommonWriteResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Update a feature in the default feature store.',
      operationId: 'ltr.update_feature.0',
    },
  })
  .delete('/_ltr/_feature/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteFeature0Params,
    query: LtrModel.ltrDeleteFeature0Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'CommonErrorResponseBase' },
    detail: {
      tags: [],
      description: 'Delete a feature from the default feature store.',
      operationId: 'ltr.delete_feature.0',
    },
  })
  .get('/_ltr/_featureset', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrSearchFeaturesets0Query,
    response: { 200: LtrModel.ltrSearchFeaturesets0Response200 },
    detail: {
      tags: [],
      description: 'Search for feature sets in a feature store.',
      operationId: 'ltr.search_featuresets.0',
    },
  })
  .get('/_ltr/_featureset/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetFeatureset0Params,
    query: LtrModel.ltrGetFeatureset0Query,
    response: { 200: LtrModel.ltrGetFeatureset0Response200, 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Get a feature set from the default feature store.',
      operationId: 'ltr.get_featureset.0',
    },
  })
  .put('/_ltr/_featureset/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateFeatureset0Params,
    query: LtrModel.ltrCreateFeatureset0Query,
    body: LtrModel.ltrCreateFeatureset0Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create or update a feature set in the default feature store.',
      operationId: 'ltr.create_featureset.0',
    },
  })
  .post('/_ltr/_featureset/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrUpdateFeatureset0Params,
    query: LtrModel.ltrUpdateFeatureset0Query,
    body: LtrModel.ltrUpdateFeatureset0Body,
    response: {
      200: 'CommonWriteResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Update a feature set in the default feature store.',
      operationId: 'ltr.update_featureset.0',
    },
  })
  .delete('/_ltr/_featureset/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteFeatureset0Params,
    query: LtrModel.ltrDeleteFeatureset0Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Delete a feature set from the default feature store.',
      operationId: 'ltr.delete_featureset.0',
    },
  })
  .post('/_ltr/_featureset/:name/_addfeatures', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrAddFeaturesToSet0Params,
    query: LtrModel.ltrAddFeaturesToSet0Query,
    body: LtrModel.ltrAddFeaturesToSet0Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      400: 'CommonErrorResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Add features to an existing feature set in the default feature store.',
      operationId: 'ltr.add_features_to_set.0',
    },
  })
  .post('/_ltr/_featureset/:name/_addfeatures/:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrAddFeaturesToSetByQuery0Params,
    query: LtrModel.ltrAddFeaturesToSetByQuery0Query,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      400: 'CommonErrorResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Add features to an existing feature set in the default feature store.',
      operationId: 'ltr.add_features_to_set_by_query.0',
    },
  })
  .post('/_ltr/_featureset/:name/_createmodel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateModelFromSet0Params,
    query: LtrModel.ltrCreateModelFromSet0Query,
    body: LtrModel.ltrCreateModelFromSet0Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      405: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create a model from an existing feature set in the default feature store.',
      operationId: 'ltr.create_model_from_set.0',
    },
  })
  .get('/_ltr/_model', ({ query }) => { throw new Error('Not implemented') }, {
    query: LtrModel.ltrSearchModels0Query,
    response: { 200: LtrModel.ltrSearchModels0Response200 },
    detail: {
      tags: [],
      description: 'Search for models in a feature store.',
      operationId: 'ltr.search_models.0',
    },
  })
  .get('/_ltr/_model/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetModel0Params,
    query: LtrModel.ltrGetModel0Query,
    response: { 200: LtrModel.ltrGetModel0Response200, 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Get a model from the default feature store.',
      operationId: 'ltr.get_model.0',
    },
  })
  .put('/_ltr/_model/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateModel0Params,
    query: LtrModel.ltrCreateModel0Query,
    body: LtrModel.ltrCreateModel0Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create or update a model in the default feature store.',
      operationId: 'ltr.create_model.0',
    },
  })
  .delete('/_ltr/_model/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteModel0Params,
    query: LtrModel.ltrDeleteModel0Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Delete a model from the default feature store.',
      operationId: 'ltr.delete_model.0',
    },
  })
  .get('/_ltr/:store', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetStore0Params,
    query: LtrModel.ltrGetStore0Query,
    response: { 200: 'LtrCommonStoreExistsResponse', 404: 'LtrCommonStoreExistsResponse' },
    detail: { tags: [], description: 'Checks if a store exists.', operationId: 'ltr.get_store.0' },
  })
  .put('/_ltr/:store', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateStore0Params,
    query: LtrModel.ltrCreateStore0Query,
    response: { 200: 'LtrCommonAcknowledgedResponse' },
    detail: {
      tags: [],
      description: 'Creates a new feature store with the specified name.',
      operationId: 'ltr.create_store.0',
    },
  })
  .delete('/_ltr/:store', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteStore0Params,
    query: LtrModel.ltrDeleteStore0Query,
    response: { 200: 'LtrCommonAcknowledgedResponse' },
    detail: {
      tags: [],
      description: 'Deletes a feature store with the specified name.',
      operationId: 'ltr.delete_store.0',
    },
  })
  .post('/_ltr/:store/_clearcache', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrClearCache1Params,
    query: LtrModel.ltrClearCache1Query,
    response: { 200: 'LtrCommonAcknowledgedResponse' },
    detail: { tags: [], description: 'Clears the store caches.', operationId: 'ltr.clear_cache.1' },
  })
  .get('/_ltr/:store/_feature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrSearchFeatures1Params,
    query: LtrModel.ltrSearchFeatures1Query,
    response: { 200: LtrModel.ltrSearchFeatures1Response200 },
    detail: {
      tags: [],
      description: 'Search for features in a feature store.',
      operationId: 'ltr.search_features.1',
    },
  })
  .get('/_ltr/:store/_feature/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetFeature1Params,
    query: LtrModel.ltrGetFeature1Query,
    response: { 200: LtrModel.ltrGetFeature1Response200, 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Get a feature from the default feature store.',
      operationId: 'ltr.get_feature.1',
    },
  })
  .put('/_ltr/:store/_feature/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateFeature1Params,
    query: LtrModel.ltrCreateFeature1Query,
    body: LtrModel.ltrCreateFeature1Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create or update a feature in the default feature store.',
      operationId: 'ltr.create_feature.1',
    },
  })
  .post('/_ltr/:store/_feature/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrUpdateFeature1Params,
    query: LtrModel.ltrUpdateFeature1Query,
    body: LtrModel.ltrUpdateFeature1Body,
    response: {
      200: 'CommonWriteResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Update a feature in the default feature store.',
      operationId: 'ltr.update_feature.1',
    },
  })
  .delete('/_ltr/:store/_feature/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteFeature1Params,
    query: LtrModel.ltrDeleteFeature1Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'CommonErrorResponseBase' },
    detail: {
      tags: [],
      description: 'Delete a feature from the default feature store.',
      operationId: 'ltr.delete_feature.1',
    },
  })
  .get('/_ltr/:store/_featureset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrSearchFeaturesets1Params,
    query: LtrModel.ltrSearchFeaturesets1Query,
    response: { 200: LtrModel.ltrSearchFeaturesets1Response200 },
    detail: {
      tags: [],
      description: 'Search for feature sets in a feature store.',
      operationId: 'ltr.search_featuresets.1',
    },
  })
  .get('/_ltr/:store/_featureset/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetFeatureset1Params,
    query: LtrModel.ltrGetFeatureset1Query,
    response: { 200: LtrModel.ltrGetFeatureset1Response200, 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Get a feature set from the default feature store.',
      operationId: 'ltr.get_featureset.1',
    },
  })
  .put('/_ltr/:store/_featureset/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateFeatureset1Params,
    query: LtrModel.ltrCreateFeatureset1Query,
    body: LtrModel.ltrCreateFeatureset1Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create or update a feature set in the default feature store.',
      operationId: 'ltr.create_featureset.1',
    },
  })
  .post('/_ltr/:store/_featureset/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrUpdateFeatureset1Params,
    query: LtrModel.ltrUpdateFeatureset1Query,
    body: LtrModel.ltrUpdateFeatureset1Body,
    response: {
      200: 'CommonWriteResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Update a feature set in the default feature store.',
      operationId: 'ltr.update_featureset.1',
    },
  })
  .delete('/_ltr/:store/_featureset/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteFeatureset1Params,
    query: LtrModel.ltrDeleteFeatureset1Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Delete a feature set from the default feature store.',
      operationId: 'ltr.delete_featureset.1',
    },
  })
  .post('/_ltr/:store/_featureset/:name/_addfeatures', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrAddFeaturesToSet2Params,
    query: LtrModel.ltrAddFeaturesToSet2Query,
    body: LtrModel.ltrAddFeaturesToSet2Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      400: 'CommonErrorResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Add features to an existing feature set in the default feature store.',
      operationId: 'ltr.add_features_to_set.2',
    },
  })
  .post('/_ltr/:store/_featureset/:name/_addfeatures/:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrAddFeaturesToSetByQuery1Params,
    query: LtrModel.ltrAddFeaturesToSetByQuery1Query,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      400: 'CommonErrorResponseBase',
      404: 'LtrCommonNotFoundResponse',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Add features to an existing feature set in the default feature store.',
      operationId: 'ltr.add_features_to_set_by_query.1',
    },
  })
  .post('/_ltr/:store/_featureset/:name/_createmodel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateModelFromSet1Params,
    query: LtrModel.ltrCreateModelFromSet1Query,
    body: LtrModel.ltrCreateModelFromSet1Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      405: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create a model from an existing feature set in the default feature store.',
      operationId: 'ltr.create_model_from_set.1',
    },
  })
  .get('/_ltr/:store/_model', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrSearchModels1Params,
    query: LtrModel.ltrSearchModels1Query,
    response: { 200: LtrModel.ltrSearchModels1Response200 },
    detail: {
      tags: [],
      description: 'Search for models in a feature store.',
      operationId: 'ltr.search_models.1',
    },
  })
  .get('/_ltr/:store/_model/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrGetModel1Params,
    query: LtrModel.ltrGetModel1Query,
    response: { 200: LtrModel.ltrGetModel1Response200, 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Get a model from the default feature store.',
      operationId: 'ltr.get_model.1',
    },
  })
  .put('/_ltr/:store/_model/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrCreateModel1Params,
    query: LtrModel.ltrCreateModel1Query,
    body: LtrModel.ltrCreateModel1Body,
    response: {
      200: 'CommonWriteResponseBase',
      201: 'CommonWriteResponseBase',
      409: 'CommonErrorResponseBase',
    },
    detail: {
      tags: [],
      description: 'Create or update a model in the default feature store.',
      operationId: 'ltr.create_model.1',
    },
  })
  .delete('/_ltr/:store/_model/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LtrModel.ltrDeleteModel1Params,
    query: LtrModel.ltrDeleteModel1Query,
    response: { 200: 'CommonWriteResponseBase', 404: 'LtrCommonNotFoundResponse' },
    detail: {
      tags: [],
      description: 'Delete a model from the default feature store.',
      operationId: 'ltr.delete_model.1',
    },
  })
