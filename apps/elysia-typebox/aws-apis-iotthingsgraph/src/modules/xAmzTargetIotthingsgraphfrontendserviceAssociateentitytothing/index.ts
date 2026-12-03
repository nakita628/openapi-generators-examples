import { Elysia } from 'elysia'
import {
  AssociateEntityToThingRequestSchema,
  AssociateEntityToThingResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThingNameSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceAssociateentitytothingModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceAssociateentitytothing = new Elysia()
  .model({
    AssociateEntityToThingRequest: AssociateEntityToThingRequestSchema,
    AssociateEntityToThingResponse: AssociateEntityToThingResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThingName: ThingNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceAssociateentitytothingModel.AssociateEntityToThingHeaders,
      body: 'AssociateEntityToThingRequest',
      response: {
        200: 'AssociateEntityToThingResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalFailureException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          "<p>Associates a device with a concrete thing that is in the user's registry.</p> <p>A thing can be associated with only one device at a time. If you associate a thing with a new device id, its previous association will be removed.</p>",
        operationId: 'AssociateEntityToThing',
      },
    },
  )
