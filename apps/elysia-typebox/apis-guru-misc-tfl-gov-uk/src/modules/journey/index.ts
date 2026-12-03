import { Elysia } from 'elysia'
import {
  TflApiCommonJourneyPlannerJpElevationSchema,
  TflApiPresentationEntitiesAdditionalPropertiesSchema,
  TflApiPresentationEntitiesCrowdingSchema,
  TflApiPresentationEntitiesDisruptedRouteSchema,
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesIdentifierSchema,
  TflApiPresentationEntitiesInstructionSchema,
  TflApiPresentationEntitiesInstructionStepSchema,
  TflApiPresentationEntitiesJourneyPlannerFareSchema,
  TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema,
  TflApiPresentationEntitiesJourneyPlannerFareTapSchema,
  TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema,
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesJourneyPlannerJourneySchema,
  TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema,
  TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
  TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema,
  TflApiPresentationEntitiesJourneyPlannerLegSchema,
  TflApiPresentationEntitiesJourneyPlannerObstacleSchema,
  TflApiPresentationEntitiesJourneyPlannerPathSchema,
  TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema,
  TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema,
  TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema,
  TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
  TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesLineGroupSchema,
  TflApiPresentationEntitiesLineModeGroupSchema,
  TflApiPresentationEntitiesLineServiceTypeInfoSchema,
  TflApiPresentationEntitiesLineStatusSchema,
  TflApiPresentationEntitiesMatchedRouteSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPassengerFlowSchema,
  TflApiPresentationEntitiesPathAttributeSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPointSchema,
  TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesTrainLoadingSchema,
  TflApiPresentationEntitiesValidityPeriodSchema,
} from '../../components/schemas'
import { JourneyModel } from './model'

export const journey = new Elysia()
  .model({
    TflApiCommonJourneyPlannerJpElevation: TflApiCommonJourneyPlannerJpElevationSchema,
    TflApiPresentationEntitiesAdditionalProperties:
      TflApiPresentationEntitiesAdditionalPropertiesSchema,
    TflApiPresentationEntitiesCrowding: TflApiPresentationEntitiesCrowdingSchema,
    TflApiPresentationEntitiesDisruptedRoute: TflApiPresentationEntitiesDisruptedRouteSchema,
    TflApiPresentationEntitiesDisruption: TflApiPresentationEntitiesDisruptionSchema,
    TflApiPresentationEntitiesIdentifier: TflApiPresentationEntitiesIdentifierSchema,
    TflApiPresentationEntitiesInstruction: TflApiPresentationEntitiesInstructionSchema,
    TflApiPresentationEntitiesInstructionStep: TflApiPresentationEntitiesInstructionStepSchema,
    TflApiPresentationEntitiesJourneyPlannerFare:
      TflApiPresentationEntitiesJourneyPlannerFareSchema,
    TflApiPresentationEntitiesJourneyPlannerFareCaveat:
      TflApiPresentationEntitiesJourneyPlannerFareCaveatSchema,
    TflApiPresentationEntitiesJourneyPlannerFareTap:
      TflApiPresentationEntitiesJourneyPlannerFareTapSchema,
    TflApiPresentationEntitiesJourneyPlannerFareTapDetails:
      TflApiPresentationEntitiesJourneyPlannerFareTapDetailsSchema,
    TflApiPresentationEntitiesJourneyPlannerItineraryResult:
      TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
    TflApiPresentationEntitiesJourneyPlannerJourney:
      TflApiPresentationEntitiesJourneyPlannerJourneySchema,
    TflApiPresentationEntitiesJourneyPlannerJourneyFare:
      TflApiPresentationEntitiesJourneyPlannerJourneyFareSchema,
    TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationData:
      TflApiPresentationEntitiesJourneyPlannerJourneyPlannerCycleHireDockingStationDataSchema,
    TflApiPresentationEntitiesJourneyPlannerJourneyVector:
      TflApiPresentationEntitiesJourneyPlannerJourneyVectorSchema,
    TflApiPresentationEntitiesJourneyPlannerLeg: TflApiPresentationEntitiesJourneyPlannerLegSchema,
    TflApiPresentationEntitiesJourneyPlannerObstacle:
      TflApiPresentationEntitiesJourneyPlannerObstacleSchema,
    TflApiPresentationEntitiesJourneyPlannerPath:
      TflApiPresentationEntitiesJourneyPlannerPathSchema,
    TflApiPresentationEntitiesJourneyPlannerPlannedWork:
      TflApiPresentationEntitiesJourneyPlannerPlannedWorkSchema,
    TflApiPresentationEntitiesJourneyPlannerRouteOption:
      TflApiPresentationEntitiesJourneyPlannerRouteOptionSchema,
    TflApiPresentationEntitiesJourneyPlannerSearchCriteria:
      TflApiPresentationEntitiesJourneyPlannerSearchCriteriaSchema,
    TflApiPresentationEntitiesJourneyPlannerTimeAdjustment:
      TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentSchema,
    TflApiPresentationEntitiesJourneyPlannerTimeAdjustments:
      TflApiPresentationEntitiesJourneyPlannerTimeAdjustmentsSchema,
    TflApiPresentationEntitiesLine: TflApiPresentationEntitiesLineSchema,
    TflApiPresentationEntitiesLineGroup: TflApiPresentationEntitiesLineGroupSchema,
    TflApiPresentationEntitiesLineModeGroup: TflApiPresentationEntitiesLineModeGroupSchema,
    TflApiPresentationEntitiesLineServiceTypeInfo:
      TflApiPresentationEntitiesLineServiceTypeInfoSchema,
    TflApiPresentationEntitiesLineStatus: TflApiPresentationEntitiesLineStatusSchema,
    TflApiPresentationEntitiesMatchedRoute: TflApiPresentationEntitiesMatchedRouteSchema,
    TflApiPresentationEntitiesMode: TflApiPresentationEntitiesModeSchema,
    TflApiPresentationEntitiesPassengerFlow: TflApiPresentationEntitiesPassengerFlowSchema,
    TflApiPresentationEntitiesPathAttribute: TflApiPresentationEntitiesPathAttributeSchema,
    TflApiPresentationEntitiesPlace: TflApiPresentationEntitiesPlaceSchema,
    TflApiPresentationEntitiesPoint: TflApiPresentationEntitiesPointSchema,
    TflApiPresentationEntitiesRouteSectionNaptanEntrySequence:
      TflApiPresentationEntitiesRouteSectionNaptanEntrySequenceSchema,
    TflApiPresentationEntitiesStopPoint: TflApiPresentationEntitiesStopPointSchema,
    TflApiPresentationEntitiesTrainLoading: TflApiPresentationEntitiesTrainLoadingSchema,
    TflApiPresentationEntitiesValidityPeriod: TflApiPresentationEntitiesValidityPeriodSchema,
  })
  .get('/Journey/JourneyResults/:from/to/:to', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: JourneyModel.Journey_JourneyResultsParams,
    query: JourneyModel.Journey_JourneyResultsQuery,
    response: { 200: 'TflApiPresentationEntitiesJourneyPlannerItineraryResult' },
    detail: {
      tags: ['Journey'],
      summary: 'Perform a Journey Planner search from the parameters specified in simple types',
      operationId: 'Journey_JourneyResults',
    },
  })
  .get('/Journey/Meta/Modes', () => { throw new Error('Not implemented') }, {
    response: { 200: JourneyModel.Journey_MetaResponse200 },
    detail: {
      tags: ['Journey'],
      summary: 'Gets a list of all of the available journey planner modes',
      operationId: 'Journey_Meta',
    },
  })
