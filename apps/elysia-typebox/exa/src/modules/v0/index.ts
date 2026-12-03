import { Elysia, t } from 'elysia'
import {
  ArticleEntitySchema,
  CompanyEntitySchema,
  CreateCriterionParametersSchema,
  CreateEnrichmentParametersSchema,
  CreateImportParametersSchema,
  CreateImportResponseSchema,
  CreateMonitorParametersSchema,
  CreateWebhookParametersSchema,
  CreateWebsetParametersSchema,
  CreateWebsetSearchParametersSchema,
  CustomEntitySchema,
  EnrichmentResultSchema,
  EntitySchema,
  EventSchema,
  EventTypeSchema,
  GetWebsetResponseSchema,
  ImportSchema,
  ListEventsResponseSchema,
  ListImportsResponseSchema,
  ListMonitorRunsResponseSchema,
  ListMonitorsResponseSchema,
  ListWebhookAttemptsResponseSchema,
  ListWebhooksResponseSchema,
  ListWebsetItemResponseSchema,
  ListWebsetsResponseSchema,
  MonitorSchema,
  MonitorBehaviorSchema,
  MonitorCadenceSchema,
  MonitorRunSchema,
  PersonEntitySchema,
  PreviewWebsetParametersSchema,
  PreviewWebsetResponseSchema,
  ResearchPaperEntitySchema,
  UpdateEnrichmentParametersSchema,
  UpdateImportSchema,
  UpdateMonitorSchema,
  UpdateWebhookParametersSchema,
  UpdateWebsetRequestSchema,
  WebhookSchema,
  WebhookAttemptSchema,
  WebsetSchema,
  WebsetEnrichmentSchema,
  WebsetEnrichmentFormatSchema,
  WebsetItemSchema,
  WebsetItemArticlePropertiesSchema,
  WebsetItemCompanyPropertiesSchema,
  WebsetItemCustomPropertiesSchema,
  WebsetItemEvaluationSchema,
  WebsetItemPersonPropertiesSchema,
  WebsetItemPreviewSchema,
  WebsetItemResearchPaperPropertiesSchema,
  WebsetSearchSchema,
  WebsetSearchBehaviorSchema,
  WebsetSearchCanceledReasonSchema,
  WebsetsTeamInfoSchema,
} from '../../components/schemas'
import { V0Model } from './model'

export const v0 = new Elysia()
  .model({
    ArticleEntity: ArticleEntitySchema,
    CompanyEntity: CompanyEntitySchema,
    CreateCriterionParameters: CreateCriterionParametersSchema,
    CreateEnrichmentParameters: CreateEnrichmentParametersSchema,
    CreateImportParameters: CreateImportParametersSchema,
    CreateImportResponse: CreateImportResponseSchema,
    CreateMonitorParameters: CreateMonitorParametersSchema,
    CreateWebhookParameters: CreateWebhookParametersSchema,
    CreateWebsetParameters: CreateWebsetParametersSchema,
    CreateWebsetSearchParameters: CreateWebsetSearchParametersSchema,
    CustomEntity: CustomEntitySchema,
    EnrichmentResult: EnrichmentResultSchema,
    Entity: EntitySchema,
    Event: EventSchema,
    EventType: EventTypeSchema,
    GetWebsetResponse: GetWebsetResponseSchema,
    Import: ImportSchema,
    ListEventsResponse: ListEventsResponseSchema,
    ListImportsResponse: ListImportsResponseSchema,
    ListMonitorRunsResponse: ListMonitorRunsResponseSchema,
    ListMonitorsResponse: ListMonitorsResponseSchema,
    ListWebhookAttemptsResponse: ListWebhookAttemptsResponseSchema,
    ListWebhooksResponse: ListWebhooksResponseSchema,
    ListWebsetItemResponse: ListWebsetItemResponseSchema,
    ListWebsetsResponse: ListWebsetsResponseSchema,
    Monitor: MonitorSchema,
    MonitorBehavior: MonitorBehaviorSchema,
    MonitorCadence: MonitorCadenceSchema,
    MonitorRun: MonitorRunSchema,
    PersonEntity: PersonEntitySchema,
    PreviewWebsetParameters: PreviewWebsetParametersSchema,
    PreviewWebsetResponse: PreviewWebsetResponseSchema,
    ResearchPaperEntity: ResearchPaperEntitySchema,
    UpdateEnrichmentParameters: UpdateEnrichmentParametersSchema,
    UpdateImport: UpdateImportSchema,
    UpdateMonitor: UpdateMonitorSchema,
    UpdateWebhookParameters: UpdateWebhookParametersSchema,
    UpdateWebsetRequest: UpdateWebsetRequestSchema,
    Webhook: WebhookSchema,
    WebhookAttempt: WebhookAttemptSchema,
    Webset: WebsetSchema,
    WebsetEnrichment: WebsetEnrichmentSchema,
    WebsetEnrichmentFormat: WebsetEnrichmentFormatSchema,
    WebsetItem: WebsetItemSchema,
    WebsetItemArticleProperties: WebsetItemArticlePropertiesSchema,
    WebsetItemCompanyProperties: WebsetItemCompanyPropertiesSchema,
    WebsetItemCustomProperties: WebsetItemCustomPropertiesSchema,
    WebsetItemEvaluation: WebsetItemEvaluationSchema,
    WebsetItemPersonProperties: WebsetItemPersonPropertiesSchema,
    WebsetItemPreview: WebsetItemPreviewSchema,
    WebsetItemResearchPaperProperties: WebsetItemResearchPaperPropertiesSchema,
    WebsetSearch: WebsetSearchSchema,
    WebsetSearchBehavior: WebsetSearchBehaviorSchema,
    WebsetSearchCanceledReason: WebsetSearchCanceledReasonSchema,
    WebsetsTeamInfo: WebsetsTeamInfoSchema,
  })
  .get('/v0/teams/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebsetsTeamInfo' },
    detail: {
      tags: ['Teams'],
      summary: 'Get team info',
      description:
        'Returns information about the authenticated team, including current concurrency usage and limits.',
      operationId: 'teams-me-get',
    },
  })
  .get('/v0/websets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V0Model.websetsListQuery,
    response: { 200: 'ListWebsetsResponse' },
    detail: {
      tags: ['Websets'],
      summary: 'List all Websets',
      description:
        'Returns a list of Websets.\n\nYou can paginate through the results using the `cursor` parameter.\n\nYou can filter results using the `search` parameter to find Websets by ID, external ID, or title.',
      operationId: 'websets-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebsetParameters',
    response: { 201: 'Webset', 409: t.Void() },
    detail: {
      tags: ['Websets'],
      summary: 'Create a Webset',
      description:
        'Creates a new Webset with optional search, import, and enrichment configurations. The Webset will automatically begin processing once created.\n\nYou can specify an `externalId` to reference the Webset with your own identifiers for easier integration.',
      operationId: 'websets-create',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/websets/:webset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsGetParams,
    query: V0Model.websetsGetQuery,
    response: { 200: 'GetWebsetResponse', 404: t.Void() },
    detail: {
      tags: ['Websets'],
      summary: 'Get a Webset',
      description:
        'Returns a Webset by `id` or `externalId`, including its status, searches, imports, enrichments, and monitors.\n\nPass `expand=items` to include up to the first 100 items in the response.',
      operationId: 'websets-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/:webset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsUpdateParams,
    body: 'UpdateWebsetRequest',
    response: { 200: 'Webset', 404: t.Void() },
    detail: {
      tags: ['Websets'],
      summary: 'Update a Webset',
      description:
        'Updates the `title` or `metadata` of a Webset. Searches, imports, and enrichments are managed through their own endpoints.',
      operationId: 'websets-update',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .delete('/v0/websets/:webset', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsDeleteParams,
    response: { 200: 'Webset', 404: t.Void() },
    detail: {
      tags: ['Websets'],
      summary: 'Delete a Webset',
      description:
        'Deletes a Webset.\n\nOnce deleted, the Webset and all its Items will no longer be available.',
      operationId: 'websets-delete',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/:webset/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsCancelParams,
    response: { 200: 'Webset' },
    detail: {
      tags: ['Websets'],
      summary: 'Cancel a running Webset',
      description:
        'Cancels all operations being performed on a Webset.\n\nAny enrichment or search will be stopped and the Webset will be marked as `idle`.',
      operationId: 'websets-cancel',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/:webset/searches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsSearchesCreateParams,
    body: 'CreateWebsetSearchParameters',
    response: { 200: 'WebsetSearch' },
    detail: {
      tags: ['Searches'],
      summary: 'Create a Search',
      description:
        'Creates a new Search for the Webset.\n\nThe default behavior is to reuse the previous Search results and evaluate them against the new criteria.',
      operationId: 'websets-searches-create',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/websets/:webset/searches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsSearchesGetParams,
    response: { 200: 'WebsetSearch' },
    detail: {
      tags: ['Searches'],
      summary: 'Get a Search',
      description: 'Gets a Search by id',
      operationId: 'websets-searches-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/:webset/searches/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsSearchesCancelParams,
    response: { 200: 'WebsetSearch' },
    detail: {
      tags: ['Searches'],
      summary: 'Cancel a running Search',
      description:
        'Cancels a currently running Search.\n\nYou can cancel all searches at once by using the `websets/:webset/cancel` endpoint.',
      operationId: 'websets-searches-cancel',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/:webset/enrichments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsEnrichmentsCreateParams,
    body: 'CreateEnrichmentParameters',
    response: { 200: 'WebsetEnrichment' },
    detail: {
      tags: ['Enrichments'],
      summary: 'Create an Enrichment',
      description: 'Create an Enrichment for a Webset.',
      operationId: 'websets-enrichments-create',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/websets/:webset/enrichments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsEnrichmentsGetParams,
    response: { 200: 'WebsetEnrichment' },
    detail: {
      tags: ['Enrichments'],
      summary: 'Get an Enrichment',
      description:
        'Returns an Enrichment configured on a Webset, including its status, description, format, and options.',
      operationId: 'websets-enrichments-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .delete('/v0/websets/:webset/enrichments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsEnrichmentsDeleteParams,
    response: { 200: 'WebsetEnrichment' },
    detail: {
      tags: ['Enrichments'],
      summary: 'Delete an Enrichment',
      description:
        'When deleting an Enrichment, any running enrichments will be canceled and all existing `enrichment_result` generated by this Enrichment will no longer be available.',
      operationId: 'websets-enrichments-delete',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .patch('/v0/websets/:webset/enrichments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsEnrichmentsUpdateParams,
    body: 'UpdateEnrichmentParameters',
    response: { 200: t.Void() },
    detail: {
      tags: ['Enrichments'],
      summary: 'Update an Enrichment',
      description: 'Update an Enrichment configuration for a Webset.',
      operationId: 'websets-enrichments-update',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/:webset/enrichments/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsEnrichmentsCancelParams,
    response: { 200: 'WebsetEnrichment' },
    detail: {
      tags: ['Enrichments'],
      summary: 'Cancel a running Enrichment',
      description:
        'All running enrichments will be canceled. You can not resume an Enrichment after it has been canceled.',
      operationId: 'websets-enrichments-cancel',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/websets/:webset/items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsItemsGetParams,
    response: { 200: 'WebsetItem' },
    detail: {
      tags: ['Items'],
      summary: 'Get an Item',
      description: 'Returns a Webset Item.',
      operationId: 'websets-items-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .delete('/v0/websets/:webset/items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsItemsDeleteParams,
    response: { 200: 'WebsetItem' },
    detail: {
      tags: ['Items'],
      summary: 'Delete an Item',
      description:
        'Deletes an Item from the Webset.\n\nThis will cancel any enrichment process for it.',
      operationId: 'websets-items-delete',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/websets/:webset/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V0Model.websetsItemsListParams,
    query: V0Model.websetsItemsListQuery,
    response: { 200: 'ListWebsetItemResponse' },
    detail: {
      tags: ['Items'],
      summary: 'List all Items for a Webset',
      description:
        'Returns a list of Webset Items.\n\nYou can paginate through the Items using the `cursor` parameter.',
      operationId: 'websets-items-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/websets/preview', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V0Model.websetsPreviewQuery,
    body: 'PreviewWebsetParameters',
    response: { 200: 'PreviewWebsetResponse', 422: t.Void() },
    detail: {
      tags: ['Websets Preview'],
      summary: 'Preview a webset',
      description:
        'Returns how a search query will be interpreted before you create a Webset, including the detected entity, generated criteria, and suggested enrichments.',
      operationId: 'websets-preview',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/monitors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V0Model.monitorsListQuery,
    response: { 200: 'ListMonitorsResponse' },
    detail: {
      tags: ['Monitors'],
      summary: 'List Monitors',
      description: 'Lists all monitors for the Webset.',
      operationId: 'monitors-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/monitors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMonitorParameters',
    response: { 201: 'Monitor' },
    detail: {
      tags: ['Monitors'],
      summary: 'Create a Monitor',
      description:
        'Creates a Monitor that searches for new Items for a Webset on a `cron` schedule in the given `timezone`.',
      operationId: 'monitors-create',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/monitors/:monitor', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.monitorsGetParams,
    response: { 200: 'Monitor' },
    detail: {
      tags: ['Monitors'],
      summary: 'Get Monitor',
      description: 'Gets a specific monitor.',
      operationId: 'monitors-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .delete('/v0/monitors/:monitor', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.monitorsDeleteParams,
    response: { 200: 'Monitor' },
    detail: {
      tags: ['Monitors'],
      summary: 'Delete Monitor',
      description: 'Deletes a monitor.',
      operationId: 'monitors-delete',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .patch('/v0/monitors/:monitor', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.monitorsUpdateParams,
    body: 'UpdateMonitor',
    response: { 200: 'Monitor' },
    detail: {
      tags: ['Monitors'],
      summary: 'Update Monitor',
      description: 'Updates a monitor configuration.',
      operationId: 'monitors-update',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/monitors/:monitor/runs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.monitorsRunsListParams,
    response: { 200: 'ListMonitorRunsResponse' },
    detail: {
      tags: ['Monitors Runs'],
      summary: 'List Monitor Runs',
      description: 'Lists all runs for the Monitor.',
      operationId: 'monitors-runs-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/monitors/:monitor/runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.monitorsRunsGetParams,
    response: { 200: 'MonitorRun' },
    detail: {
      tags: ['Monitors Runs'],
      summary: 'Get Monitor Run',
      description: 'Gets a specific monitor run.',
      operationId: 'monitors-runs-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/imports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V0Model.importsListQuery,
    response: { 200: 'ListImportsResponse' },
    detail: {
      tags: ['Imports'],
      summary: 'List Imports',
      description: 'Lists all imports for the Webset.',
      operationId: 'imports-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImportParameters',
    response: { 201: 'CreateImportResponse' },
    detail: {
      tags: ['Imports'],
      summary: 'Create an Import',
      description:
        'Creates an Import for your own data. Upload the file to the returned `uploadUrl` before `uploadValidUntil`, 1 hour after creation. Use an Import to enrich its records, to search within them with `scope`, or to leave them out of searches with `exclude`.',
      operationId: 'imports-create',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.importsGetParams,
    response: { 200: 'Import' },
    detail: {
      tags: ['Imports'],
      summary: 'Get Import',
      description: 'Gets a specific import.',
      operationId: 'imports-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .delete('/v0/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.importsDeleteParams,
    response: { 200: 'Import' },
    detail: {
      tags: ['Imports'],
      summary: 'Delete Import',
      description: 'Deletes a import.',
      operationId: 'imports-delete',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .patch('/v0/imports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.importsUpdateParams,
    body: 'UpdateImport',
    response: { 200: 'Import' },
    detail: {
      tags: ['Imports'],
      summary: 'Update Import',
      description: 'Updates a import configuration.',
      operationId: 'imports-update',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V0Model.webhooksListQuery,
    response: { 200: 'ListWebhooksResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description:
        'Returns the active Webhooks for your team.\n\nYou can paginate through the results using the `cursor` parameter.',
      operationId: 'webhooks-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .post('/v0/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebhookParameters',
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a Webhook',
      description:
        'Creates a Webhook that delivers the selected events to your URL as they occur.\n\nThe response includes the signing `secret` used to verify deliveries; it is only returned on creation.',
      operationId: 'webhooks-create',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.webhooksGetParams,
    response: { 200: 'Webhook', 404: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a Webhook',
      description:
        'Returns a Webhook by id, including its status, subscribed events, target URL, and metadata. The signing `secret` is not returned.',
      operationId: 'webhooks-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .delete('/v0/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.webhooksDeleteParams,
    response: { 200: 'Webhook', 404: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a Webhook',
      description:
        'Deletes a Webhook. Its status becomes `inactive`, which stops future webhook deliveries to its URL.',
      operationId: 'webhooks-delete',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .patch('/v0/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V0Model.webhooksUpdateParams,
    body: 'UpdateWebhookParameters',
    response: { 200: 'Webhook', 404: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a Webhook',
      description:
        'Updates the target URL, subscribed events, or metadata of a Webhook. Omitted fields are left unchanged.',
      operationId: 'webhooks-update',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/webhooks/:id/attempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V0Model.webhooksAttemptsListParams,
    query: V0Model.webhooksAttemptsListQuery,
    response: { 200: 'ListWebhookAttemptsResponse' },
    detail: {
      tags: ['Webhooks Attempts'],
      summary: 'List webhook attempts',
      description: 'List all attempts made by a Webhook ordered in descending order.',
      operationId: 'webhooks-attempts-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: V0Model.eventsListQuery,
    response: { 200: 'ListEventsResponse' },
    detail: {
      tags: ['Events'],
      summary: 'List all Events',
      description:
        'List all events that have occurred in the system.\n\nYou can paginate through the results using the `cursor` parameter.',
      operationId: 'events-list',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
  .get('/v0/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V0Model.eventsGetParams,
    response: { 200: 'Event', 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Get an Event',
      description:
        'Get a single Event by id.\n\nYou can subscribe to Events by creating a Webhook.',
      operationId: 'events-get',
      security: [{ apiKey: [] }, { bearer: [] }],
    },
  })
