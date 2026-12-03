import { Elysia } from 'elysia'
import {
  AmpInspectionResultSchema,
  AmpIssueSchema,
  BlockedResourceSchema,
  DetectedItemsSchema,
  ImageSchema,
  IndexStatusInspectionResultSchema,
  InspectUrlIndexRequestSchema,
  InspectUrlIndexResponseSchema,
  ItemSchema,
  MobileFriendlyIssueSchema,
  MobileUsabilityInspectionResultSchema,
  MobileUsabilityIssueSchema,
  ResourceIssueSchema,
  RichResultsInspectionResultSchema,
  RichResultsIssueSchema,
  RunMobileFriendlyTestRequestSchema,
  RunMobileFriendlyTestResponseSchema,
  TestStatusSchema,
  UrlInspectionResultSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AmpInspectionResult: AmpInspectionResultSchema,
    AmpIssue: AmpIssueSchema,
    BlockedResource: BlockedResourceSchema,
    DetectedItems: DetectedItemsSchema,
    Image: ImageSchema,
    IndexStatusInspectionResult: IndexStatusInspectionResultSchema,
    InspectUrlIndexRequest: InspectUrlIndexRequestSchema,
    InspectUrlIndexResponse: InspectUrlIndexResponseSchema,
    Item: ItemSchema,
    MobileFriendlyIssue: MobileFriendlyIssueSchema,
    MobileUsabilityInspectionResult: MobileUsabilityInspectionResultSchema,
    MobileUsabilityIssue: MobileUsabilityIssueSchema,
    ResourceIssue: ResourceIssueSchema,
    RichResultsInspectionResult: RichResultsInspectionResultSchema,
    RichResultsIssue: RichResultsIssueSchema,
    RunMobileFriendlyTestRequest: RunMobileFriendlyTestRequestSchema,
    RunMobileFriendlyTestResponse: RunMobileFriendlyTestResponseSchema,
    TestStatus: TestStatusSchema,
    UrlInspectionResult: UrlInspectionResultSchema,
  })
  .post('/v1/urlInspection/index:inspect', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchconsoleUrlInspectionIndexInspectQuery,
    body: 'InspectUrlIndexRequest',
    response: { 200: 'InspectUrlIndexResponse' },
    detail: {
      tags: ['urlInspection'],
      description: 'Index inspection.',
      operationId: 'searchconsole.urlInspection.index.inspect',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/webmasters.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/webmasters.readonly'],
        },
      ],
    },
  })
  .post('/v1/urlTestingTools/mobileFriendlyTest:run', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchconsoleUrlTestingToolsMobileFriendlyTestRunQuery,
    body: 'RunMobileFriendlyTestRequest',
    response: { 200: 'RunMobileFriendlyTestResponse' },
    detail: {
      tags: ['urlTestingTools'],
      description: 'Runs Mobile-Friendly Test for a given URL.',
      operationId: 'searchconsole.urlTestingTools.mobileFriendlyTest.run',
    },
  })
