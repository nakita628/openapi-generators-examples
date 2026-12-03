import { Elysia } from 'elysia'
import {
  AddressIdSchema,
  ApiErrorSchema,
  BusinessIdSchema,
  CreatedAtSchema,
  CustomerIdSchema,
  DiscountIdSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  EventTypeNameSchema,
  MetaSchema,
  NotificationSettingIdSchema,
  PaginatedMetaSchema,
  PaginationSchema,
  PaymentMethodIdSchema,
  PriceIdSchema,
  SimulationSchema,
  SimulationConfigEntitiesSubscriptionCreationSchema,
  SimulationConfigEntitiesSubscriptionCreationItemsSchema,
  SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
  SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
  SimulationConfigOptionsPaymentSchema,
  SimulationConfigOptionsPaymentDunningExhaustedActionSchema,
  SimulationConfigOptionsPaymentFailedSchema,
  SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema,
  SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema,
  SimulationConfigOptionsPaymentPaymentOutcomeSchema,
  SimulationConfigOptionsPaymentRecoveredExistingSchema,
  SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema,
  SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
  SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema,
  SimulationConfigOptionsPaymentSuccessSchema,
  SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema,
  SimulationConfigSubscriptionCancellationSchema,
  SimulationConfigSubscriptionCancellationConfigCreateSchema,
  SimulationConfigSubscriptionCancellationCreateSchema,
  SimulationConfigSubscriptionCancellationEntitiesSchema,
  SimulationConfigSubscriptionCancellationEntitiesCreateSchema,
  SimulationConfigSubscriptionCancellationOptionsSchema,
  SimulationConfigSubscriptionCancellationOptionsCreateSchema,
  SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema,
  SimulationConfigSubscriptionCreationSchema,
  SimulationConfigSubscriptionCreationCreateSchema,
  SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema,
  SimulationConfigSubscriptionCreationOptionsSchema,
  SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema,
  SimulationConfigSubscriptionCreationOptionsCreateSchema,
  SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema,
  SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema,
  SimulationConfigSubscriptionPauseSchema,
  SimulationConfigSubscriptionPauseConfigCreateSchema,
  SimulationConfigSubscriptionPauseCreateSchema,
  SimulationConfigSubscriptionPauseEntitiesSchema,
  SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema,
  SimulationConfigSubscriptionPauseOptionsSchema,
  SimulationConfigSubscriptionPauseOptionsConfigCreateSchema,
  SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema,
  SimulationConfigSubscriptionRenewalSchema,
  SimulationConfigSubscriptionRenewalCreateSchema,
  SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema,
  SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema,
  SimulationConfigSubscriptionRenewalEntitiesSchema,
  SimulationConfigSubscriptionResumeSchema,
  SimulationConfigSubscriptionResumeCreateSchema,
  SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema,
  SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema,
  SimulationConfigSubscriptionResumeEntitiesSchema,
  SimulationCreateSchema,
  SimulationEventSchema,
  SimulationEventIdSchema,
  SimulationEventRequestSchema,
  SimulationEventResponseSchema,
  SimulationEventStatusSchema,
  SimulationIdSchema,
  SimulationPayloadSchema,
  SimulationRunSchema,
  SimulationRunIdSchema,
  SimulationRunIncludesSchema,
  SimulationRunScenarioIncludesModelSchema,
  SimulationRunScenarioModelSchema,
  SimulationRunSingleEventIncludesModelSchema,
  SimulationRunSingleEventModelSchema,
  SimulationRunStatusSchema,
  SimulationScenarioConfigSchema,
  SimulationScenarioCreateConfigSchema,
  SimulationScenarioEventsCreateSchema,
  SimulationScenarioEventsModelSchema,
  SimulationScenarioEventsTypeSchema,
  SimulationScenarioEventsUpdateSchema,
  SimulationStandardEventsCreateSchema,
  SimulationStandardEventsModelSchema,
  SimulationStandardEventsUpdateSchema,
  SimulationUpdateSchema,
  StatusSchema,
  SubscriptionIdSchema,
  SubscriptionItemCreateWithPriceIdSchema,
  SubscriptionItemWithPriceIdSchema,
  TimestampSchema,
  TransactionIdSchema,
  UpdatedAtSchema,
} from '../../components/schemas'
import { SimulationsModel } from './model'

export const simulations = new Elysia()
  .model({
    AddressId: AddressIdSchema,
    ApiError: ApiErrorSchema,
    BusinessId: BusinessIdSchema,
    CreatedAt: CreatedAtSchema,
    CustomerId: CustomerIdSchema,
    DiscountId: DiscountIdSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    EventTypeName: EventTypeNameSchema,
    Meta: MetaSchema,
    NotificationSettingId: NotificationSettingIdSchema,
    PaginatedMeta: PaginatedMetaSchema,
    Pagination: PaginationSchema,
    PaymentMethodId: PaymentMethodIdSchema,
    PriceId: PriceIdSchema,
    Simulation: SimulationSchema,
    SimulationConfigEntitiesSubscriptionCreation:
      SimulationConfigEntitiesSubscriptionCreationSchema,
    SimulationConfigEntitiesSubscriptionCreationItems:
      SimulationConfigEntitiesSubscriptionCreationItemsSchema,
    SimulationConfigEntitiesSubscriptionCreationNoPrices:
      SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
    SimulationConfigEntitiesSubscriptionCreationTransaction:
      SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
    SimulationConfigOptionsPayment: SimulationConfigOptionsPaymentSchema,
    SimulationConfigOptionsPaymentDunningExhaustedAction:
      SimulationConfigOptionsPaymentDunningExhaustedActionSchema,
    SimulationConfigOptionsPaymentFailed: SimulationConfigOptionsPaymentFailedSchema,
    SimulationConfigOptionsPaymentFailedDunningExhaustedAction:
      SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema,
    SimulationConfigOptionsPaymentFailedPaymentOutcome:
      SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema,
    SimulationConfigOptionsPaymentPaymentOutcome:
      SimulationConfigOptionsPaymentPaymentOutcomeSchema,
    SimulationConfigOptionsPaymentRecoveredExisting:
      SimulationConfigOptionsPaymentRecoveredExistingSchema,
    SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome:
      SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema,
    SimulationConfigOptionsPaymentRecoveredUpdated:
      SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
    SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome:
      SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema,
    SimulationConfigOptionsPaymentSuccess: SimulationConfigOptionsPaymentSuccessSchema,
    SimulationConfigOptionsPaymentSuccessPaymentOutcome:
      SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema,
    SimulationConfigSubscriptionCancellation: SimulationConfigSubscriptionCancellationSchema,
    SimulationConfigSubscriptionCancellationConfigCreate:
      SimulationConfigSubscriptionCancellationConfigCreateSchema,
    SimulationConfigSubscriptionCancellationCreate:
      SimulationConfigSubscriptionCancellationCreateSchema,
    SimulationConfigSubscriptionCancellationEntities:
      SimulationConfigSubscriptionCancellationEntitiesSchema,
    SimulationConfigSubscriptionCancellationEntitiesCreate:
      SimulationConfigSubscriptionCancellationEntitiesCreateSchema,
    SimulationConfigSubscriptionCancellationOptions:
      SimulationConfigSubscriptionCancellationOptionsSchema,
    SimulationConfigSubscriptionCancellationOptionsCreate:
      SimulationConfigSubscriptionCancellationOptionsCreateSchema,
    SimulationConfigSubscriptionCancellationOptionsEffectiveFrom:
      SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema,
    SimulationConfigSubscriptionCreation: SimulationConfigSubscriptionCreationSchema,
    SimulationConfigSubscriptionCreationCreate: SimulationConfigSubscriptionCreationCreateSchema,
    SimulationConfigSubscriptionCreationCreateSubscriptionCreation:
      SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema,
    SimulationConfigSubscriptionCreationOptions: SimulationConfigSubscriptionCreationOptionsSchema,
    SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs:
      SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema,
    SimulationConfigSubscriptionCreationOptionsCreate:
      SimulationConfigSubscriptionCreationOptionsCreateSchema,
    SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs:
      SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema,
    SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs:
      SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema,
    SimulationConfigSubscriptionPause: SimulationConfigSubscriptionPauseSchema,
    SimulationConfigSubscriptionPauseConfigCreate:
      SimulationConfigSubscriptionPauseConfigCreateSchema,
    SimulationConfigSubscriptionPauseCreate: SimulationConfigSubscriptionPauseCreateSchema,
    SimulationConfigSubscriptionPauseEntities: SimulationConfigSubscriptionPauseEntitiesSchema,
    SimulationConfigSubscriptionPauseEntitiesConfigCreate:
      SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema,
    SimulationConfigSubscriptionPauseOptions: SimulationConfigSubscriptionPauseOptionsSchema,
    SimulationConfigSubscriptionPauseOptionsConfigCreate:
      SimulationConfigSubscriptionPauseOptionsConfigCreateSchema,
    SimulationConfigSubscriptionPauseOptionsEffectiveFrom:
      SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema,
    SimulationConfigSubscriptionRenewal: SimulationConfigSubscriptionRenewalSchema,
    SimulationConfigSubscriptionRenewalCreate: SimulationConfigSubscriptionRenewalCreateSchema,
    SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal:
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema,
    SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities:
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema,
    SimulationConfigSubscriptionRenewalEntities: SimulationConfigSubscriptionRenewalEntitiesSchema,
    SimulationConfigSubscriptionResume: SimulationConfigSubscriptionResumeSchema,
    SimulationConfigSubscriptionResumeCreate: SimulationConfigSubscriptionResumeCreateSchema,
    SimulationConfigSubscriptionResumeCreateSubscriptionResume:
      SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema,
    SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities:
      SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema,
    SimulationConfigSubscriptionResumeEntities: SimulationConfigSubscriptionResumeEntitiesSchema,
    SimulationCreate: SimulationCreateSchema,
    SimulationEvent: SimulationEventSchema,
    SimulationEventId: SimulationEventIdSchema,
    SimulationEventRequest: SimulationEventRequestSchema,
    SimulationEventResponse: SimulationEventResponseSchema,
    SimulationEventStatus: SimulationEventStatusSchema,
    SimulationId: SimulationIdSchema,
    SimulationPayload: SimulationPayloadSchema,
    SimulationRun: SimulationRunSchema,
    SimulationRunId: SimulationRunIdSchema,
    SimulationRunIncludes: SimulationRunIncludesSchema,
    SimulationRunScenarioIncludesModel: SimulationRunScenarioIncludesModelSchema,
    SimulationRunScenarioModel: SimulationRunScenarioModelSchema,
    SimulationRunSingleEventIncludesModel: SimulationRunSingleEventIncludesModelSchema,
    SimulationRunSingleEventModel: SimulationRunSingleEventModelSchema,
    SimulationRunStatus: SimulationRunStatusSchema,
    SimulationScenarioConfig: SimulationScenarioConfigSchema,
    SimulationScenarioCreateConfig: SimulationScenarioCreateConfigSchema,
    SimulationScenarioEventsCreate: SimulationScenarioEventsCreateSchema,
    SimulationScenarioEventsModel: SimulationScenarioEventsModelSchema,
    SimulationScenarioEventsType: SimulationScenarioEventsTypeSchema,
    SimulationScenarioEventsUpdate: SimulationScenarioEventsUpdateSchema,
    SimulationStandardEventsCreate: SimulationStandardEventsCreateSchema,
    SimulationStandardEventsModel: SimulationStandardEventsModelSchema,
    SimulationStandardEventsUpdate: SimulationStandardEventsUpdateSchema,
    SimulationUpdate: SimulationUpdateSchema,
    Status: StatusSchema,
    SubscriptionId: SubscriptionIdSchema,
    SubscriptionItemCreateWithPriceId: SubscriptionItemCreateWithPriceIdSchema,
    SubscriptionItemWithPriceId: SubscriptionItemWithPriceIdSchema,
    Timestamp: TimestampSchema,
    TransactionId: TransactionIdSchema,
    UpdatedAt: UpdatedAtSchema,
  })
  .get('/simulations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SimulationsModel.listSimulationsQuery,
    headers: SimulationsModel.listSimulationsHeaders,
    response: { 200: SimulationsModel.listSimulationsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulations'],
      summary: 'List simulations',
      description:
        'Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
      operationId: 'list-simulations',
    },
  })
  .post('/simulations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulationCreate',
    response: { 201: SimulationsModel.createSimulationResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulations'],
      summary: 'Create a simulation',
      description:
        "Creates a new simulation for a notification setting (notification destination).\n\nsimulated webhook payloads with real data. The API key making the request needs read permissions:\n\n* For the entities you provided, or the request fails.\n* For related entities which aren't nested in the entities you provided, or static examples will be used instead.\n\nFor example, when creating a subscription renewal scenario simulation with an API key that has a `subscription.read` permission but not a `transaction.read` permission,\nthe request succeeds and the subscription data will be used in simulated payloads, but the related transaction data won't be used in payloads and falls back to a static example.\n\nIf you don't provide a `config.entities` object, simulated webhook payloads are populated with static examples.\n\nIf successful, your response includes a copy of the new simulation entity.",
      operationId: 'create-simulation',
    },
  })
  .get('/simulations/:simulation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.getSimulationParams,
    response: { 200: SimulationsModel.getSimulationResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulations'],
      summary: 'Get a simulation',
      description: 'Returns a simulation using its ID.',
      operationId: 'get-simulation',
    },
  })
  .patch('/simulations/:simulation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.updateSimulationParams,
    body: 'SimulationUpdate',
    response: { 200: SimulationsModel.updateSimulationResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulations'],
      summary: 'Update a simulation',
      description:
        "Updates a simulation using its ID.\n\nFor scenario simulations, you can optionally include a `config.entities` object in the request body with entity IDs to populate\nsimulated webhook payloads with real data. The API key making the request needs read permissions:\n\n* For the entities you provided, or the request fails.\n* For related entities which aren't nested in the entities you provided, or static examples will be used instead.\n\nFor example, when updating a subscription renewal scenario simulation with an API key that has a `subscription.read` permission but not a `transaction.read` permission,\nthe request succeeds and the subscription data will be used in simulated payloads, but the related transaction data won't be used in payloads and falls back to a static example.\n\nIf you don't provide a `config.entities` object, simulated webhook payloads are populated with static examples.\n\nIf successful, your response includes a copy of the updated simulation entity.",
      operationId: 'update-simulation',
    },
  })
  .get('/simulations/:simulation_id/runs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.listSimulationRunsParams,
    query: SimulationsModel.listSimulationRunsQuery,
    headers: SimulationsModel.listSimulationRunsHeaders,
    response: { 200: SimulationsModel.listSimulationRunsResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulation runs'],
      summary: 'List runs for a simulation',
      description:
        'Returns a paginated list of simulation runs. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).\n\nUse the `include` parameter to [include related entities](https://developer.paddle.com/api-reference/about/include-entities) in the response.',
      operationId: 'list-simulation-runs',
    },
  })
  .post('/simulations/:simulation_id/runs', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.createSimulationRunParams,
    response: { 201: SimulationsModel.createSimulationRunResponse201, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulation runs'],
      summary: 'Create a run for a simulation',
      description:
        'Creates a new simulation run for a simulation.\n\nIf successful, your response includes a copy of the new simulation run entity.',
      operationId: 'create-simulation-run',
    },
  })
  .get('/simulations/:simulation_id/runs/:simulation_run_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.getSimulationRunParams,
    query: SimulationsModel.getSimulationRunQuery,
    response: { 200: SimulationsModel.getSimulationRunResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Simulation runs'],
      summary: 'Get a run for a simulation',
      description:
        'Returns a simulation run using its ID.\n\nUse the `include` parameter to include related entities in the response.',
      operationId: 'get-simulation-run',
    },
  })
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SimulationsModel.listSimulationsEventsParams,
      query: SimulationsModel.listSimulationsEventsQuery,
      headers: SimulationsModel.listSimulationsEventsHeaders,
      response: {
        200: SimulationsModel.listSimulationsEventsResponse200,
        default: 'ErrorResponse',
      },
      detail: {
        tags: ['Simulation run events'],
        summary: 'List events for a simulation run',
        description:
          'Returns a paginated list of simulations. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
        operationId: 'list-simulations-events',
      },
    },
  )
  .get(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: SimulationsModel.getSimulationEventParams,
      response: { 200: SimulationsModel.getSimulationEventResponse200, default: 'ErrorResponse' },
      detail: {
        tags: ['Simulation run events'],
        summary: 'Get an event for a simulation run',
        description: 'Returns a simulation event using its ID.',
        operationId: 'get-simulation-event',
      },
    },
  )
  .post(
    '/simulations/:simulation_id/runs/:simulation_run_id/events/:simulation_event_id/replay',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: SimulationsModel.replaySimulationRunEventParams,
      response: {
        202: SimulationsModel.replaySimulationRunEventResponse202,
        default: 'ErrorResponse',
      },
      detail: {
        tags: ['Simulation run events'],
        summary: 'Replay an event for a simulation run',
        description:
          'Attempts to resend a simulation run log using its ID.\n\nPaddle creates a new simulation run log entity for the replay, related to the same simulation run.\n\nIf successful, your response includes the new simulation run log entity.',
        operationId: 'replay-simulation-run-event',
      },
    },
  )
