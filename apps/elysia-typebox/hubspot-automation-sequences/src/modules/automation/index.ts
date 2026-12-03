import { Elysia, t } from 'elysia'
import {
  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
  EmailSettingsResponseSchema,
  MeetingSettingsResponseSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicCreateSequenceResponseSchema,
  PublicCreateSequenceUserViewResponseSchema,
  PublicEmailPatternResponseSchema,
  PublicSequenceCompanyMetricsResponseSchema,
  PublicSequenceEmailPatternRequestSchema,
  PublicSequenceEngagementTriggersRequestSchema,
  PublicSequenceEnrollmentLiteResponseSchema,
  PublicSequenceEnrollmentRequestSchema,
  PublicSequenceEnrollmentResponseSchema,
  PublicSequenceEnrollmentStatusByStepResponseSchema,
  PublicSequenceLiteResponseSchema,
  PublicSequencePerformanceResponseSchema,
  PublicSequencePerformanceSummaryResponseSchema,
  PublicSequenceRequestSchema,
  PublicSequenceResponseSchema,
  PublicSequenceResponseV2Schema,
  PublicSequenceSettingsRequestSchema,
  PublicSequenceSettingsResponseSchema,
  PublicSequenceStepDependencyRequestSchema,
  PublicSequenceStepDependencyResponseSchema,
  PublicSequenceStepPerformanceResponseSchema,
  PublicSequenceStepRequestSchema,
  PublicSequenceStepResponseSchema,
  PublicSequenceStepResponseV2Schema,
  PublicSequenceStepVariantRequestSchema,
  PublicSequenceTaskPatternRequestSchema,
  PublicSequenceTimelinePointResponseSchema,
  PublicTaskPatternResponseSchema,
  PublicTaskPatternResponseV2Schema,
  UnenrollmentSettingsResponseSchema,
} from '../../components/schemas'
import { AutomationModel } from './model'

export const automation = new Elysia()
  .model({
    CollectionResponseWithTotalPublicSequenceLiteResponse:
      CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
    EmailSettingsResponse: EmailSettingsResponseSchema,
    MeetingSettingsResponse: MeetingSettingsResponseSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicCreateSequenceResponse: PublicCreateSequenceResponseSchema,
    PublicCreateSequenceUserViewResponse: PublicCreateSequenceUserViewResponseSchema,
    PublicEmailPatternResponse: PublicEmailPatternResponseSchema,
    PublicSequenceCompanyMetricsResponse: PublicSequenceCompanyMetricsResponseSchema,
    PublicSequenceEmailPatternRequest: PublicSequenceEmailPatternRequestSchema,
    PublicSequenceEngagementTriggersRequest: PublicSequenceEngagementTriggersRequestSchema,
    PublicSequenceEnrollmentLiteResponse: PublicSequenceEnrollmentLiteResponseSchema,
    PublicSequenceEnrollmentRequest: PublicSequenceEnrollmentRequestSchema,
    PublicSequenceEnrollmentResponse: PublicSequenceEnrollmentResponseSchema,
    PublicSequenceEnrollmentStatusByStepResponse:
      PublicSequenceEnrollmentStatusByStepResponseSchema,
    PublicSequenceLiteResponse: PublicSequenceLiteResponseSchema,
    PublicSequencePerformanceResponse: PublicSequencePerformanceResponseSchema,
    PublicSequencePerformanceSummaryResponse: PublicSequencePerformanceSummaryResponseSchema,
    PublicSequenceRequest: PublicSequenceRequestSchema,
    PublicSequenceResponse: PublicSequenceResponseSchema,
    PublicSequenceResponseV2: PublicSequenceResponseV2Schema,
    PublicSequenceSettingsRequest: PublicSequenceSettingsRequestSchema,
    PublicSequenceSettingsResponse: PublicSequenceSettingsResponseSchema,
    PublicSequenceStepDependencyRequest: PublicSequenceStepDependencyRequestSchema,
    PublicSequenceStepDependencyResponse: PublicSequenceStepDependencyResponseSchema,
    PublicSequenceStepPerformanceResponse: PublicSequenceStepPerformanceResponseSchema,
    PublicSequenceStepRequest: PublicSequenceStepRequestSchema,
    PublicSequenceStepResponse: PublicSequenceStepResponseSchema,
    PublicSequenceStepResponseV2: PublicSequenceStepResponseV2Schema,
    PublicSequenceStepVariantRequest: PublicSequenceStepVariantRequestSchema,
    PublicSequenceTaskPatternRequest: PublicSequenceTaskPatternRequestSchema,
    PublicSequenceTimelinePointResponse: PublicSequenceTimelinePointResponseSchema,
    PublicTaskPatternResponse: PublicTaskPatternResponseSchema,
    PublicTaskPatternResponseV2: PublicTaskPatternResponseV2Schema,
    UnenrollmentSettingsResponse: UnenrollmentSettingsResponseSchema,
  })
  .get('/automation/sequences/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.getAutomationSequences202609Query,
    response: { 200: 'CollectionResponseWithTotalPublicSequenceLiteResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List sequences',
      description:
        'Retrieve a list of sequences for a specified user in your HubSpot account. This endpoint allows you to filter sequences by user ID and optionally paginate through results using a cursor. It is useful for managing and reviewing sequences associated with a particular user. ',
      operationId: 'get-/automation/sequences/2026-09',
    },
  })
  .post('/automation/sequences/2026-09/enrollments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.postAutomationSequences202609EnrollmentsQuery,
    body: 'PublicSequenceEnrollmentRequest',
    response: { 200: 'PublicSequenceEnrollmentLiteResponse', default: t.Void() },
    detail: {
      tags: ['Enrollment'],
      summary: 'Enroll a contact',
      description:
        'Enroll a contact into a sequence using the specified sequence ID. This operation requires the user ID to be provided as a query parameter. The request body must include the contact ID, sender email, and sequence ID. This endpoint is useful for automating the enrollment of contacts into predefined sequences for streamlined communication and follow-up processes.',
      operationId: 'post-/automation/sequences/2026-09/enrollments',
    },
  })
  .get('/automation/sequences/2026-09/enrollments/contact/:contactId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationSequences202609EnrollmentsContactContactIdParams,
    response: { 200: 'PublicSequenceEnrollmentResponse', default: t.Void() },
    detail: {
      tags: ['Enrollment'],
      summary: 'Retrieve enrollment details',
      description:
        "Retrieve the sequence enrollment details for a specific contact in your HubSpot account. This endpoint provides information about the sequence a contact is enrolled in, including enrollment dates and the sequence's name and ID.",
      operationId: 'get-/automation/sequences/2026-09/enrollments/contact/{contactId}',
    },
  })
  .post('/automation/sequences/2026-09/serviceaccounts/enrollments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicSequenceEnrollmentRequest',
    response: { 200: 'PublicSequenceEnrollmentLiteResponse', default: t.Void() },
    detail: {
      tags: ['Enrollment'],
      summary: 'Enroll Service Account',
      description:
        'Enroll a service account into a sequence using the specified enrollment details. This endpoint is useful for automating the process of adding service accounts to sequences, which can help streamline workflows and ensure consistent engagement strategies. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
      operationId: 'post-/automation/sequences/2026-09/serviceaccounts/enrollments',
    },
  })
  .get('/automation/sequences/2026-09/serviceaccounts/sequences', ({ query }) => { throw new Error('Not implemented') }, {
    query: AutomationModel.getAutomationSequences202609ServiceaccountsSequencesQuery,
    response: { 200: 'CollectionResponseWithTotalPublicSequenceLiteResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List sequences',
      description:
        'Retrieve a list of sequences available in the service account. This endpoint supports pagination and allows filtering by sequence name. It is useful for obtaining an overview of sequences for management or reporting purposes. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
      operationId: 'get-/automation/sequences/2026-09/serviceaccounts/sequences',
    },
  })
  .post('/automation/sequences/2026-09/serviceaccounts/sequences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicSequenceRequest',
    response: { 200: 'PublicCreateSequenceResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create sequence',
      description:
        "Create a new sequence in your HubSpot account using the specified settings and steps. This endpoint allows you to define the sequence's properties, such as its name, settings, steps, and dependencies, to automate processes effectively. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId: 'post-/automation/sequences/2026-09/serviceaccounts/sequences',
    },
  })
  .get('/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationSequences202609ServiceaccountsSequencesSequenceIdParams,
    response: { 200: 'PublicSequenceResponseV2', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve sequence',
      description:
        "Retrieve details of a specific sequence in your HubSpot account using the sequence ID. This endpoint provides comprehensive information about the sequence, including its settings, steps, and dependencies. It is useful for obtaining sequence configurations and understanding the sequence's structure and components. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId: 'get-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
    },
  })
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AutomationModel.putAutomationSequences202609ServiceaccountsSequencesSequenceIdParams,
      body: 'PublicSequenceRequest',
      response: { 200: 'PublicSequenceResponseV2', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Update sequence',
        description:
          'Update an existing sequence in your HubSpot account using its unique identifier. This endpoint allows you to modify the sequence settings, steps, and dependencies. Ensure that the sequenceId provided in the path is valid and corresponds to the sequence you wish to update. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
        operationId: 'put-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
      },
    },
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdParams,
      query: AutomationModel.deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdQuery,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Delete sequence',
        description:
          'Delete a specific sequence in your HubSpot account using its unique identifier. This operation will remove the sequence and can optionally override active enrollments if specified. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
        operationId: 'delete-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
      },
    },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AutomationModel.getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceParams,
      query:
        AutomationModel.getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQuery,
      response: { 200: 'PublicSequencePerformanceResponse', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Retrieve performance',
        description:
          "Retrieve the performance metrics of a specific sequence in your HubSpot account. This endpoint provides detailed insights into the sequence's effectiveness, including metrics such as opened, clicked, and replied rates. It is useful for analyzing the success of your sequences over time. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
        operationId:
          'get-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}/performance',
      },
    },
  )
  .get('/automation/sequences/2026-09/:sequenceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AutomationModel.getAutomationSequences202609SequenceIdParams,
    query: AutomationModel.getAutomationSequences202609SequenceIdQuery,
    response: { 200: 'PublicSequenceResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve sequence',
      description:
        "Retrieve details of a specific sequence in your HubSpot account using its unique identifier. This endpoint requires specifying the sequence ID and the user ID associated with the sequence. It is useful for accessing detailed information about a sequence's configuration and status. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId: 'get-/automation/sequences/2026-09/{sequenceId}',
    },
  })
