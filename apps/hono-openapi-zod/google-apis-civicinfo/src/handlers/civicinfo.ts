import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        query: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z.string().exactOptional(),
        includeOffices: z.stringbool().exactOptional(),
        levels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'international',
                'country',
                'administrativeArea1',
                'regional',
                'administrativeArea2',
                'locality',
                'subLocality1',
                'subLocality2',
                'special',
              ]),
            ),
          )
          .exactOptional(),
        roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'headOfState',
                'headOfGovernment',
                'deputyHeadOfGovernment',
                'governmentOfficer',
                'executiveCouncil',
                'legislatorUpperBody',
                'legislatorLowerBody',
                'highestCourtJudge',
                'judge',
                'schoolBoard',
                'specialPurposeOfficer',
                'otherRole',
              ]),
            ),
          )
          .exactOptional(),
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
    validator('param', z.object({ ocdId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        levels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'international',
                'country',
                'administrativeArea1',
                'regional',
                'administrativeArea2',
                'locality',
                'subLocality1',
                'subLocality2',
                'special',
              ]),
            ),
          )
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
        roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'headOfState',
                'headOfGovernment',
                'deputyHeadOfGovernment',
                'governmentOfficer',
                'executiveCouncil',
                'legislatorUpperBody',
                'legislatorLowerBody',
                'highestCourtJudge',
                'judge',
                'schoolBoard',
                'specialPurposeOfficer',
                'otherRole',
              ]),
            ),
          )
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z.string(),
        electionId: z.string().exactOptional(),
        officialOnly: z.stringbool().exactOptional(),
        returnAllAvailableData: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
