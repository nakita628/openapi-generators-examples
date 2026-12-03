import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DivisionSearchResponseSchema,
  ElectionsQueryResponseSchema,
  RepresentativeInfoDataSchema,
  RepresentativeInfoResponseSchema,
  VoterInfoResponseSchema,
} from '../components'

export const civicinfoHandler = new Hono()
  .get(
    '/civicinfo/v2/divisions',
    describeRoute({
      description: 'Searches for political divisions by their natural name or OCD ID.',
      operationId: 'civicinfo.divisions.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DivisionSearchResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['divisions'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/civicinfo/v2/elections',
    describeRoute({
      description: 'List of available elections to query.',
      operationId: 'civicinfo.elections.electionQuery',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ElectionsQueryResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['elections'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/civicinfo/v2/representatives',
    describeRoute({
      description:
        'Looks up political geography and representative information for a single address.',
      operationId: 'civicinfo.representatives.representativeInfoByAddress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepresentativeInfoResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['representatives'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'address?': 'string',
        'includeOffices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'levels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
          ).array(),
        ),
        'roles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/civicinfo/v2/representatives/:ocdId',
    describeRoute({
      description: 'Looks up representative information for a single geographic division.',
      operationId: 'civicinfo.representatives.representativeInfoByDivision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepresentativeInfoDataSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['representatives'],
    }),
    validator('param', type({ ocdId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'levels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'international' | 'country' | 'administrativeArea1' | 'regional' | 'administrativeArea2' | 'locality' | 'subLocality1' | 'subLocality2' | 'special'",
          ).array(),
        ),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'roles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'headOfState' | 'headOfGovernment' | 'deputyHeadOfGovernment' | 'governmentOfficer' | 'executiveCouncil' | 'legislatorUpperBody' | 'legislatorLowerBody' | 'highestCourtJudge' | 'judge' | 'schoolBoard' | 'specialPurposeOfficer' | 'otherRole'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/civicinfo/v2/voterinfo',
    describeRoute({
      description:
        "Looks up information relevant to a voter based on the voter's registered address.",
      operationId: 'civicinfo.elections.voterInfoQuery',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VoterInfoResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['elections'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        address: 'string',
        'electionId?': 'string',
        'officialOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'returnAllAvailableData?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
