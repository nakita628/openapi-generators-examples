import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DailyUsageResponseSchema, ExceptionSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const dailyUsageHandler = new Hono().get(
  '/dailyUsage/:date',
  describeRoute({
    description: 'An endpoint to obtain information on API usage for a specific day.',
    operationId: 'getDailyUsageByDate',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  apiCallsBillable: { count: 908, lastUpdated: '2023-02-21T15:00:05+00:00' },
                  apiCallsCredited: { count: 0, lastUpdated: '2023-02-21T15:00:05+00:00' },
                  apiCallsMade: { count: 908, lastUpdated: '2023-02-21T15:00:05+00:00' },
                  apiUsage: {
                    'GET /attorney/{attorneyId}': 4,
                    'GET /attorney/{attorneyId}/associatedParties': 4,
                    'GET /billingCycleUsage/{billingCycle}': 3,
                    'GET /billingCycles': 5,
                    'GET /callbacks': 1,
                    'GET /case/{caseId}': 6,
                    'GET /case/{caseId}/attorneys': 4,
                    'GET /case/{caseId}/docketEntries': 8,
                    'GET /case/{caseId}/docketEntries/primaryDocuments': 1,
                    'GET /case/{caseId}/docketEntries/secondaryDocuments': 1,
                    'GET /case/{caseId}/documents': 3,
                    'GET /case/{caseId}/hearings': 5,
                    'GET /case/{caseId}/judges': 5,
                    'GET /case/{caseId}/parties': 6,
                    'GET /case/{caseId}/relatedCases': 4,
                    'GET /caseCountAnalyticsByAreaOfLaw': 5,
                    'GET /caseCountAnalyticsByCaseClass': 5,
                    'GET /caseCountAnalyticsByCaseFiledDate': 1,
                    'GET /caseCountAnalyticsByCaseType': 5,
                    'GET /caseCountAnalyticsByCaseTypeGroup': 5,
                    'GET /caseCountAnalyticsByCourt': 5,
                    'GET /caseCountAnalyticsByCourtLocation': 5,
                    'GET /caseCountAnalyticsByCourtSystem': 5,
                    'GET /caseCountAnalyticsByCourtType': 5,
                    'GET /caseCountAnalyticsByJurisdictionGeo': 5,
                    'GET /caseCountAnalyticsByNormAttorney': 1,
                    'GET /caseCountAnalyticsByNormJudge': 1,
                    'GET /caseCountAnalyticsByNormLawFirm': 1,
                    'GET /caseCountAnalyticsByNormParty': 1,
                    'GET /caseCountAnalyticsByPartyRole': 2,
                    'GET /caseCountAnalyticsByPartyRoleGroup': 2,
                    'GET /caseDocument/{caseDocumentId}': 2,
                    'GET /caseDocumentDownload/{caseDocumentId}': 8,
                    'GET /caseDocumentOrder/callbacks': 1,
                    'GET /caseDocumentOrder/callbacks/{caseDocumentOrderCallbackId}': 37,
                    'GET /caseExport/callbacks': 1,
                    'GET /caseExport/callbacks/{caseExportCallbackId}': 10,
                    'GET /caseExport/{caseId}': 14,
                    'GET /caseSearch': 473,
                    'GET /caseSearch/{caseSearchId}': 4,
                    'GET /caseTrack/{caseId}': 3,
                    'GET /caseTracks': 3,
                    'GET /caseUpdate/{caseId}': 28,
                    'GET /caseUpdates': 1,
                    'GET /courtCoverage/{courtId}': 2,
                    'GET /dailyUsage/{date}': 17,
                    'GET /judge/{judgeId}': 2,
                    'GET /masterData/areaOfLaw': 1,
                    'GET /masterData/areaOfLaw/{areaOfLawId}': 2,
                    'GET /masterData/attorneyRepresentationType': 1,
                    'GET /masterData/attorneyRepresentationType/{attorneyRepresentationTypeId}': 2,
                    'GET /masterData/attorneyType': 1,
                    'GET /masterData/attorneyType/{attorneyTypeId}': 2,
                    'GET /masterData/caseClass': 1,
                    'GET /masterData/caseClass/{caseClassId}': 2,
                    'GET /masterData/caseRelationshipType': 1,
                    'GET /masterData/caseRelationshipType/{caseRelationshipTypeId}': 2,
                    'GET /masterData/caseStatus': 1,
                    'GET /masterData/caseStatus/{caseStatusId}': 3,
                    'GET /masterData/caseStatusGroup': 1,
                    'GET /masterData/caseStatusGroup/{caseStatusGroupId}': 2,
                    'GET /masterData/caseType': 1,
                    'GET /masterData/caseType/{caseTypeId}': 2,
                    'GET /masterData/caseTypeGroup': 1,
                    'GET /masterData/caseTypeGroup/{caseTypeGroupId}': 2,
                    'GET /masterData/causeOfAction': 1,
                    'GET /masterData/causeOfActionAdditionalData': 1,
                    'GET /masterData/causeOfActionGroup': 1,
                    'GET /masterData/charge': 1,
                    'GET /masterData/chargeAdditionalData': 1,
                    'GET /masterData/chargeDegree': 1,
                    'GET /masterData/chargeGroup': 1,
                    'GET /masterData/chargeSeverity': 1,
                    'GET /masterData/court': 1,
                    'GET /masterData/court/{courtId}': 2,
                    'GET /masterData/court/{courtId}/appealCourts': 7,
                    'GET /masterData/court/{courtId}/courtLocations': 7,
                    'GET /masterData/court/{courtId}/jurisdictionGeo': 7,
                    'GET /masterData/courtLocation': 1,
                    'GET /masterData/courtLocation/{courtLocationId}': 2,
                    'GET /masterData/courtLocation/{courtLocationId}/courts': 6,
                    'GET /masterData/courtServiceStatus': 4,
                    'GET /masterData/courtServiceStatus/{courtServiceStatusId}': 2,
                    'GET /masterData/courtSystem': 1,
                    'GET /masterData/courtSystem/{courtSystemId}': 2,
                    'GET /masterData/courtType': 1,
                    'GET /masterData/courtType/{courtTypeId}': 2,
                    'GET /masterData/judgeType': 1,
                    'GET /masterData/judgeType/{judgeTypeId}': 2,
                    'GET /masterData/jurisdictionGeo': 1,
                    'GET /masterData/jurisdictionGeo/{jurisdictionGeoId}': 2,
                    'GET /masterData/jurisdictionGeo/{jurisdictionGeoId}/courts': 3,
                    'GET /masterData/partyRole': 1,
                    'GET /masterData/partyRole/{partyRoleId}': 2,
                    'GET /masterData/partyRoleGroup': 1,
                    'GET /masterData/partyRoleGroup/{partyRoleGroupId}': 2,
                    'GET /normAttorney/{normAttorneyId}': 6,
                    'GET /normAttorney/{normAttorneyId}/associatedNormJudges': 4,
                    'GET /normAttorney/{normAttorneyId}/associatedNormLawFirms': 4,
                    'GET /normAttorney/{normAttorneyId}/associatedNormParties': 4,
                    'GET /normAttorney/{normAttorneyId}/caseCountAnalyticsByOpposingNormAttorney': 4,
                    'GET /normAttorneySearch': 1,
                    'GET /normJudge/{normJudgeId}': 10,
                    'GET /normJudge/{normJudgeId}/associatedNormAttorneys': 2,
                    'GET /normJudge/{normJudgeId}/associatedNormLawFirms': 9,
                    'GET /normJudge/{normJudgeId}/associatedNormParties': 9,
                    'GET /normJudgeSearch': 1,
                    'GET /normLawFirm/{normLawFirmId}': 3,
                    'GET /normLawFirm/{normLawFirmId}/associatedNormAttorneys': 2,
                    'GET /normLawFirm/{normLawFirmId}/associatedNormJudges': 2,
                    'GET /normLawFirm/{normLawFirmId}/associatedNormParties': 2,
                    'GET /normLawFirm/{normLawFirmId}/caseCountAnalyticsByOpposingNormLawFirm': 2,
                    'GET /normLawFirmSearch': 1,
                    'GET /normParty/{normPartyId}': 3,
                    'GET /normParty/{normPartyId}/associatedNormAttorneys': 2,
                    'GET /normParty/{normPartyId}/associatedNormJudges': 2,
                    'GET /normParty/{normPartyId}/associatedNormLawFirms': 2,
                    'GET /normParty/{normPartyId}/caseCountAnalyticsByOpposingNormParty': 2,
                    'GET /normPartySearch': 1,
                    'GET /pacerCredential/{pacerUserId}': 2,
                    'GET /party/{partyId}': 2,
                    'GET /party/{partyId}/associatedAttorneys': 4,
                    'POST /generateNewToken': 2,
                    'PUT /caseDocumentOrder': 20,
                    'PUT /caseTrack': 3,
                    'PUT /caseUpdate': 24,
                    'PUT /pacerCredential': 1,
                  },
                  object: 'DailyUsageResponse',
                  usageEndTime: '2023-02-21T23:59:59+00:00',
                  usageStartTime: '2023-02-21T00:00:00+00:00',
                },
              },
              sampleResponse1: {
                value: {
                  apiCallsBillable: { count: 0, lastUpdated: null },
                  apiCallsCredited: { count: 0, lastUpdated: null },
                  apiCallsMade: { count: 0, lastUpdated: null },
                  apiUsage: {},
                  object: 'DailyUsageResponse',
                  usageEndTime: '2022-04-25T23:59:59+00:00',
                  usageStartTime: '2022-04-25T00:00:00+00:00',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(DailyUsageResponseSchema)),
          },
        },
        description: 'OK',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              sample404Response: {
                value: {
                  code: 'UN404',
                  details: 'Invalid request. Please check the `date`.',
                  message: 'RESOURCE_NOT_FOUND',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': {
            examples: {
              Internal_Server_Error: {
                value: {
                  code: 'UN500',
                  details: 'Something went wrong. Please retry again later.',
                  message: 'INTERNAL_SERVER_ERROR',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Get API usage for a requested Date.',
    tags: ['Usage API'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ date: Type.String({ format: 'date', minLength: 10, maxLength: 10 }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
