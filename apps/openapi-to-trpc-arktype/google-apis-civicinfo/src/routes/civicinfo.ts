import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DivisionSearchResponseSchema,
  ElectionsQueryResponseSchema,
  RepresentativeInfoDataSchema,
  RepresentativeInfoResponseSchema,
  VoterInfoResponseSchema,
} from '../components'

const t = initTRPC.create()

export const civicinfoRouter = t.router({
  getCivicinfoV2Divisions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'query?': 'string',
      }),
    )
    .output(DivisionSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Elections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(ElectionsQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Representatives: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'address?': 'string',
        'includeOffices?': 'boolean',
        'levels?': type(
          "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
        ).array(),
        'roles?': type(
          "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
        ).array(),
      }),
    )
    .output(RepresentativeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2RepresentativesOcdId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        ocdId: 'string',
        'levels?': type(
          "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
        ).array(),
        'recursive?': 'boolean',
        'roles?': type(
          "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
        ).array(),
      }),
    )
    .output(RepresentativeInfoDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCivicinfoV2Voterinfo: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        address: 'string',
        'electionId?': 'string',
        'officialOnly?': 'boolean',
        'returnAllAvailableData?': 'boolean',
      }),
    )
    .output(VoterInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
