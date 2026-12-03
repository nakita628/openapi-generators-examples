import { Elysia } from 'elysia'
import {
  DissociateEntityFromThingRequestSchema,
  DissociateEntityFromThingResponseSchema,
  EntityTypeSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThingNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDissociateentityfromthingModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDissociateentityfromthing = new Elysia()
  .model({
    DissociateEntityFromThingRequest: DissociateEntityFromThingRequestSchema,
    DissociateEntityFromThingResponse: DissociateEntityFromThingResponseSchema,
    EntityType: EntityTypeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThingName: ThingNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDissociateentityfromthingModel.DissociateEntityFromThingHeaders,
      body: 'DissociateEntityFromThingRequest',
      response: {
        200: 'DissociateEntityFromThingResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalFailureException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Dissociates a device entity from a concrete thing. The action takes only the type of the entity that you need to dissociate because only one entity of a particular type can be associated with a thing.',
        operationId: 'DissociateEntityFromThing',
      },
    },
  )
