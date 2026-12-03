import { Elysia } from 'elysia'
import {
  AddressBookDataSchema,
  AddressBookDataListSchema,
  AddressBookDescriptionSchema,
  AddressBookNameSchema,
  ArnSchema,
  FilterSchema,
  FilterKeySchema,
  FilterListSchema,
  FilterValueSchema,
  FilterValueListSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SearchAddressBooksRequestSchema,
  SearchAddressBooksResponseSchema,
  SortSchema,
  SortKeySchema,
  SortListSchema,
  SortValueSchema,
  TotalCountSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessSearchaddressbooksModel } from './model'

export const xAmzTargetAlexaforbusinessSearchaddressbooks = new Elysia()
  .model({
    AddressBookData: AddressBookDataSchema,
    AddressBookDataList: AddressBookDataListSchema,
    AddressBookDescription: AddressBookDescriptionSchema,
    AddressBookName: AddressBookNameSchema,
    Arn: ArnSchema,
    Filter: FilterSchema,
    FilterKey: FilterKeySchema,
    FilterList: FilterListSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SearchAddressBooksRequest: SearchAddressBooksRequestSchema,
    SearchAddressBooksResponse: SearchAddressBooksResponseSchema,
    Sort: SortSchema,
    SortKey: SortKeySchema,
    SortList: SortListSchema,
    SortValue: SortValueSchema,
    TotalCount: TotalCountSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessSearchaddressbooksModel.SearchAddressBooksQuery,
    headers: XAmzTargetAlexaforbusinessSearchaddressbooksModel.SearchAddressBooksHeaders,
    body: 'SearchAddressBooksRequest',
    response: { 200: 'SearchAddressBooksResponse' },
    detail: {
      tags: [],
      description:
        'Searches address books and lists the ones that meet a set of filter and sort criteria.',
      operationId: 'SearchAddressBooks',
    },
  })
