import { Elysia } from 'elysia'
import {
  ArnSchema,
  FilterSchema,
  FilterKeySchema,
  FilterListSchema,
  FilterValueSchema,
  FilterValueListSchema,
  MaxResultsSchema,
  NetworkEapMethodSchema,
  NetworkProfileDataSchema,
  NetworkProfileDataListSchema,
  NetworkProfileDescriptionSchema,
  NetworkProfileNameSchema,
  NetworkSecurityTypeSchema,
  NetworkSsidSchema,
  NextTokenSchema,
  SearchNetworkProfilesRequestSchema,
  SearchNetworkProfilesResponseSchema,
  SortSchema,
  SortKeySchema,
  SortListSchema,
  SortValueSchema,
  TotalCountSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessSearchnetworkprofilesModel } from './model'

export const xAmzTargetAlexaforbusinessSearchnetworkprofiles = new Elysia()
  .model({
    Arn: ArnSchema,
    Filter: FilterSchema,
    FilterKey: FilterKeySchema,
    FilterList: FilterListSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
    MaxResults: MaxResultsSchema,
    NetworkEapMethod: NetworkEapMethodSchema,
    NetworkProfileData: NetworkProfileDataSchema,
    NetworkProfileDataList: NetworkProfileDataListSchema,
    NetworkProfileDescription: NetworkProfileDescriptionSchema,
    NetworkProfileName: NetworkProfileNameSchema,
    NetworkSecurityType: NetworkSecurityTypeSchema,
    NetworkSsid: NetworkSsidSchema,
    NextToken: NextTokenSchema,
    SearchNetworkProfilesRequest: SearchNetworkProfilesRequestSchema,
    SearchNetworkProfilesResponse: SearchNetworkProfilesResponseSchema,
    Sort: SortSchema,
    SortKey: SortKeySchema,
    SortList: SortListSchema,
    SortValue: SortValueSchema,
    TotalCount: TotalCountSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessSearchnetworkprofilesModel.SearchNetworkProfilesQuery,
    headers: XAmzTargetAlexaforbusinessSearchnetworkprofilesModel.SearchNetworkProfilesHeaders,
    body: 'SearchNetworkProfilesRequest',
    response: { 200: 'SearchNetworkProfilesResponse' },
    detail: {
      tags: [],
      description:
        'Searches network profiles and lists the ones that meet a set of filter and sort criteria.',
      operationId: 'SearchNetworkProfiles',
    },
  })
