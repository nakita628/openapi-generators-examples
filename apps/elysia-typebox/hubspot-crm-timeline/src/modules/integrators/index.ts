import { Elysia, t } from 'elysia'
import {
  AppEventOccurrenceSchema,
  AppEventResolutionResponseSchema,
  BatchInputAppEventOccurrenceSchema,
  BatchResponseAppEventOccurrenceSchema,
  DeveloperQualifiedSymbolSchema,
  ErrorDetailSchema,
  ExternalAppEventResolutionRequestSchema,
  StandardErrorSchema,
  TimelineEventIFrameSchema,
} from '../../components/schemas'
import { IntegratorsModel } from './model'

export const integrators = new Elysia()
  .model({
    AppEventOccurrence: AppEventOccurrenceSchema,
    AppEventResolutionResponse: AppEventResolutionResponseSchema,
    BatchInputAppEventOccurrence: BatchInputAppEventOccurrenceSchema,
    BatchResponseAppEventOccurrence: BatchResponseAppEventOccurrenceSchema,
    DeveloperQualifiedSymbol: DeveloperQualifiedSymbolSchema,
    ErrorDetail: ErrorDetailSchema,
    ExternalAppEventResolutionRequest: ExternalAppEventResolutionRequestSchema,
    StandardError: StandardErrorSchema,
    TimelineEventIFrame: TimelineEventIFrameSchema,
  })
  .post('/integrators/timeline/2026-09/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppEventOccurrence',
    response: {
      200: t.Void(),
      201: 'AppEventOccurrence',
      400: t.Void(),
      409: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Advanced'],
      summary: 'Send event data (single)',
      description: 'Send a single instance of event data to a specified event type.',
      operationId: 'post-/integrators/timeline/2026-09/events_create',
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.companies.write'] },
        { oauth2: ['crm.schemas.deals.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['tickets.sensitive.v2'] },
        { oauth2: ['crm.schemas.tickets.write'] },
        { oauth2: ['tickets.highly_sensitive.v2'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['timeline.write'] },
      ],
    },
  })
  .post('/integrators/timeline/2026-09/events/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputAppEventOccurrence',
    response: {
      200: 'BatchResponseAppEventOccurrence',
      400: t.Void(),
      409: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch insert events',
      description:
        'Insert a batch of new App Event occurrences into the timeline. Each occurrence in the batch is immutable, and if an occurrence with the same ID already exists, the entire batch will be rejected. The batch can include occurrences from multiple event types, but all must belong to a single portal.',
      operationId:
        'post-/integrators/timeline/2026-09/events/batch_/integrators/timeline/2026-03/events/batch',
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.companies.write'] },
        { oauth2: ['crm.schemas.deals.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['tickets.sensitive.v2'] },
        { oauth2: ['crm.schemas.tickets.write'] },
        { oauth2: ['tickets.highly_sensitive.v2'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['timeline.write'] },
      ],
    },
  })
  .post('/integrators/timeline/2026-09/types/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExternalAppEventResolutionRequest',
    response: { 200: 'AppEventResolutionResponse', 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Resolve Event Type',
      description:
        'Resolve the fully qualified name (FQN) of an App Event Type using its developer coordinates, which include the project name and developer symbol. This endpoint is used for event types managed through Projects and does not support legacy or non-migrated event types.',
      operationId:
        'post-/integrators/timeline/2026-09/types/projects_/integrators/timeline/2026-03/types/projects',
      security: [{ developer_hapikey: [] }],
    },
  })
