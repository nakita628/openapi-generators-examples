import { Elysia } from 'elysia'
import {
  AdWordsLocationExtensionsSchema,
  AttributeSchema,
  AttributeMetadataSchema,
  AttributeValueMetadataSchema,
  AttributesSchema,
  BatchGetCategoriesResponseSchema,
  BusinessHoursSchema,
  CategoriesSchema,
  CategorySchema,
  ChainSchema,
  ChainNameSchema,
  ChainUriSchema,
  DateSchema,
  EmptySchema,
  FreeFormServiceItemSchema,
  GoogleLocationSchema,
  LabelSchema,
  LatLngSchema,
  ListAttributeMetadataResponseSchema,
  ListCategoriesResponseSchema,
  ListLocationsResponseSchema,
  LocationSchema,
  MetadataSchema,
  MoneySchema,
  MoreHoursSchema,
  MoreHoursTypeSchema,
  OpenInfoSchema,
  PhoneNumbersSchema,
  PlaceInfoSchema,
  PlacesSchema,
  PostalAddressSchema,
  ProfileSchema,
  RelationshipDataSchema,
  RelevantLocationSchema,
  RepeatedEnumAttributeValueSchema,
  SearchChainsResponseSchema,
  SearchGoogleLocationsRequestSchema,
  SearchGoogleLocationsResponseSchema,
  ServiceAreaBusinessSchema,
  ServiceItemSchema,
  ServiceTypeSchema,
  SpecialHourPeriodSchema,
  SpecialHoursSchema,
  StructuredServiceItemSchema,
  TimeOfDaySchema,
  TimePeriodSchema,
  UriAttributeValueSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AdWordsLocationExtensions: AdWordsLocationExtensionsSchema,
    Attribute: AttributeSchema,
    AttributeMetadata: AttributeMetadataSchema,
    AttributeValueMetadata: AttributeValueMetadataSchema,
    Attributes: AttributesSchema,
    BatchGetCategoriesResponse: BatchGetCategoriesResponseSchema,
    BusinessHours: BusinessHoursSchema,
    Categories: CategoriesSchema,
    Category: CategorySchema,
    Chain: ChainSchema,
    ChainName: ChainNameSchema,
    ChainUri: ChainUriSchema,
    Date: DateSchema,
    Empty: EmptySchema,
    FreeFormServiceItem: FreeFormServiceItemSchema,
    GoogleLocation: GoogleLocationSchema,
    Label: LabelSchema,
    LatLng: LatLngSchema,
    ListAttributeMetadataResponse: ListAttributeMetadataResponseSchema,
    ListCategoriesResponse: ListCategoriesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    Location: LocationSchema,
    Metadata: MetadataSchema,
    Money: MoneySchema,
    MoreHours: MoreHoursSchema,
    MoreHoursType: MoreHoursTypeSchema,
    OpenInfo: OpenInfoSchema,
    PhoneNumbers: PhoneNumbersSchema,
    PlaceInfo: PlaceInfoSchema,
    Places: PlacesSchema,
    PostalAddress: PostalAddressSchema,
    Profile: ProfileSchema,
    RelationshipData: RelationshipDataSchema,
    RelevantLocation: RelevantLocationSchema,
    RepeatedEnumAttributeValue: RepeatedEnumAttributeValueSchema,
    SearchChainsResponse: SearchChainsResponseSchema,
    SearchGoogleLocationsRequest: SearchGoogleLocationsRequestSchema,
    SearchGoogleLocationsResponse: SearchGoogleLocationsResponseSchema,
    ServiceAreaBusiness: ServiceAreaBusinessSchema,
    ServiceItem: ServiceItemSchema,
    ServiceType: ServiceTypeSchema,
    SpecialHourPeriod: SpecialHourPeriodSchema,
    SpecialHours: SpecialHoursSchema,
    StructuredServiceItem: StructuredServiceItemSchema,
    TimeOfDay: TimeOfDaySchema,
    TimePeriod: TimePeriodSchema,
    UriAttributeValue: UriAttributeValueSchema,
  })
  .get('/v1/attributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessbusinessinformationAttributesListQuery,
    response: { 200: 'ListAttributeMetadataResponse' },
    detail: {
      tags: ['attributes'],
      description:
        'Returns the list of attributes that would be available for a location with the given primary category and country.',
      operationId: 'mybusinessbusinessinformation.attributes.list',
    },
  })
  .get('/v1/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessbusinessinformationCategoriesListQuery,
    response: { 200: 'ListCategoriesResponse' },
    detail: {
      tags: ['categories'],
      description:
        "Returns a list of business categories. Search will match the category name but not the category ID. Search only matches the front of a category name (that is, 'food' may return 'Food Court' but not 'Fast Food Restaurant').",
      operationId: 'mybusinessbusinessinformation.categories.list',
    },
  })
  .get('/v1/categories:batchGet', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessbusinessinformationCategoriesBatchGetQuery,
    response: { 200: 'BatchGetCategoriesResponse' },
    detail: {
      tags: ['categories'],
      description:
        'Returns a list of business categories for the provided language and GConcept ids.',
      operationId: 'mybusinessbusinessinformation.categories.batchGet',
    },
  })
  .get('/v1/chains:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessbusinessinformationChainsSearchQuery,
    response: { 200: 'SearchChainsResponse' },
    detail: {
      tags: ['chains'],
      description: 'Searches the chain based on chain name.',
      operationId: 'mybusinessbusinessinformation.chains.search',
    },
  })
  .post('/v1/googleLocations:search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessbusinessinformationGoogleLocationsSearchQuery,
    body: 'SearchGoogleLocationsRequest',
    response: { 200: 'SearchGoogleLocationsResponse' },
    detail: {
      tags: ['googleLocations'],
      description:
        'Search all of the possible locations that are a match to the specified request.',
      operationId: 'mybusinessbusinessinformation.googleLocations.search',
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinessinformationLocationsGetAttributesParams,
    query: V1Model.mybusinessbusinessinformationLocationsGetAttributesQuery,
    response: { 200: 'Attributes' },
    detail: {
      tags: ['locations'],
      description: 'Looks up all the attributes set for a given location.',
      operationId: 'mybusinessbusinessinformation.locations.getAttributes',
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinessinformationLocationsDeleteParams,
    query: V1Model.mybusinessbusinessinformationLocationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['locations'],
      description:
        'Deletes a location. If this location cannot be deleted using the API and it is marked so in the `google.mybusiness.businessinformation.v1.LocationState`, use the [Google Business Profile](https://business.google.com/manage/) website.',
      operationId: 'mybusinessbusinessinformation.locations.delete',
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinessinformationLocationsUpdateAttributesParams,
    query: V1Model.mybusinessbusinessinformationLocationsUpdateAttributesQuery,
    body: 'Attributes',
    response: { 200: 'Attributes' },
    detail: {
      tags: ['locations'],
      description: 'Update attributes for a given location.',
      operationId: 'mybusinessbusinessinformation.locations.updateAttributes',
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinessinformationAccountsLocationsListParams,
    query: V1Model.mybusinessbusinessinformationAccountsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists the locations for the specified account.',
      operationId: 'mybusinessbusinessinformation.accounts.locations.list',
    },
  })
  .post('/v1/:parent/locations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinessinformationAccountsLocationsCreateParams,
    query: V1Model.mybusinessbusinessinformationAccountsLocationsCreateQuery,
    body: 'Location',
    response: { 200: 'Location' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a new Location that will be owned by the logged in user.',
      operationId: 'mybusinessbusinessinformation.accounts.locations.create',
    },
  })
