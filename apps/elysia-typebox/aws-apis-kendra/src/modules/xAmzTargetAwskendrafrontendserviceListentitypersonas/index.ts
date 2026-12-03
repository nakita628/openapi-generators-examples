import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityIdSchema,
  ExperienceIdSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListEntityPersonasRequestSchema,
  ListEntityPersonasResponseSchema,
  MaxResultsIntegerForListEntityPersonasRequestSchema,
  NextTokenSchema,
  PersonaSchema,
  PersonasSummarySchema,
  PersonasSummaryListSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListentitypersonasModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListentitypersonas = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityId: EntityIdSchema,
    ExperienceId: ExperienceIdSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEntityPersonasRequest: ListEntityPersonasRequestSchema,
    ListEntityPersonasResponse: ListEntityPersonasResponseSchema,
    MaxResultsIntegerForListEntityPersonasRequest:
      MaxResultsIntegerForListEntityPersonasRequestSchema,
    NextToken: NextTokenSchema,
    Persona: PersonaSchema,
    PersonasSummary: PersonasSummarySchema,
    PersonasSummaryList: PersonasSummaryListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwskendrafrontendserviceListentitypersonasModel.ListEntityPersonasQuery,
      headers: XAmzTargetAwskendrafrontendserviceListentitypersonasModel.ListEntityPersonasHeaders,
      body: 'ListEntityPersonasRequest',
      response: {
        200: 'ListEntityPersonasResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Lists specific permissions of users and groups with access to your Amazon Kendra experience.',
        operationId: 'ListEntityPersonas',
      },
    },
  )
