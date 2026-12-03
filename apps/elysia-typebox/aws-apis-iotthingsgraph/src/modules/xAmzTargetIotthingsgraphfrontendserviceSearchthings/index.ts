import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SearchThingsRequestSchema,
  SearchThingsResponseSchema,
  ThingSchema,
  ThingArnSchema,
  ThingNameSchema,
  ThingsSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceSearchthingsModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceSearchthings = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchThingsRequest: SearchThingsRequestSchema,
    SearchThingsResponse: SearchThingsResponseSchema,
    Thing: ThingSchema,
    ThingArn: ThingArnSchema,
    ThingName: ThingNameSchema,
    Things: ThingsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetIotthingsgraphfrontendserviceSearchthingsModel.SearchThingsQuery,
      headers: XAmzTargetIotthingsgraphfrontendserviceSearchthingsModel.SearchThingsHeaders,
      body: 'SearchThingsRequest',
      response: {
        200: 'SearchThingsResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalFailureException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          "<p>Searches for things associated with the specified entity. You can search by both device and device model.</p> <p>For example, if two different devices, camera1 and camera2, implement the camera device model, the user can associate thing1 to camera1 and thing2 to camera2. <code>SearchThings(camera2)</code> will return only thing2, but <code>SearchThings(camera)</code> will return both thing1 and thing2.</p> <p>This action searches for exact matches and doesn't perform partial text matching.</p>",
        operationId: 'SearchThings',
      },
    },
  )
