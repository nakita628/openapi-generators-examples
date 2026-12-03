import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttendanceCountersSchema,
  BatchInputMarketingEventCreateRequestParamsSchema,
  BatchInputMarketingEventEmailSubscriberSchema,
  BatchInputMarketingEventExternalUniqueIdentifierSchema,
  BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
  BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  BatchInputMarketingEventSubscriberSchema,
  BatchResponseMarketingEventPublicDefaultResponseSchema,
  BatchResponseMarketingEventPublicDefaultResponseV2Schema,
  BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
  BatchResponseSubscriberEmailResponseSchema,
  BatchResponseSubscriberVidResponseSchema,
  CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
  CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
  CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
  CollectionResponseWithTotalParticipationBreakdownSchema,
  CollectionResponseWithTotalPublicListSchema,
  EventDetailSettingsSchema,
  EventDetailSettingsUrlSchema,
  MarketingEventCompleteRequestParamsSchema,
  MarketingEventCreateRequestParamsSchema,
  MarketingEventDefaultResponseSchema,
  MarketingEventPublicDefaultResponseSchema,
  MarketingEventPublicDefaultResponseV2Schema,
  MarketingEventPublicReadResponseSchema,
  MarketingEventPublicReadResponseV2Schema,
  MarketingEventPublicUpdateRequestV2Schema,
  MarketingEventUpdateRequestParamsSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const marketingHandler = new Hono()
  .get(
    '/marketing/marketing-events/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List',
      description:
        'Retrieve a list of marketing events for the specified API version. This endpoint supports pagination to navigate through large sets of data. Use this to access marketing event details in a paginated format.',
      operationId: 'get-/marketing/marketing-events/2026-09_/marketing/marketing-events/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    describeRoute({
      tags: ['List Associations'],
      summary: 'Get lists associated with a marketing event',
      description:
        'Gets lists associated with a marketing event by external account id and external event id',
      operationId:
        'get-/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists_getAllByExternalAccountAndEventIds',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionResponseWithTotalPublicListSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalAccountId: Type.String({ examples: [null] }),
          externalEventId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    describeRoute({
      tags: ['List Associations'],
      summary: 'Associate a list with a marketing event',
      description:
        'Associates a list with a marketing event by external account id, external event id, and ILS list id',
      operationId:
        'put-/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}_associateByExternalAccountAndEventIds',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalAccountId: Type.String({ examples: [null] }),
          externalEventId: Type.String({ examples: [null] }),
          listId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    describeRoute({
      tags: ['List Associations'],
      summary: 'Disassociate a list from a marketing event',
      description:
        'Disassociates a list from a marketing event by external account id, external event id, and ILS list id',
      operationId:
        'delete-/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}_disassociateByExternalAccountAndEventIds',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalAccountId: Type.String({ examples: [null] }),
          externalEventId: Type.String({ examples: [null] }),
          listId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists',
    describeRoute({
      tags: ['List Associations'],
      summary: 'Get lists associated with a marketing event',
      description: 'Gets lists associated with a marketing event by marketing event id',
      operationId:
        'get-/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists_getAllByMarketingEventId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionResponseWithTotalPublicListSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ marketingEventId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    describeRoute({
      tags: ['List Associations'],
      summary: 'Associate a list with a marketing event',
      description: 'Associates a list with a marketing event by marketing event id and ILS list id',
      operationId:
        'put-/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}_associateByMarketingEventId',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          listId: Type.String({ examples: [null] }),
          marketingEventId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    describeRoute({
      tags: ['List Associations'],
      summary: 'Disassociate a list from a marketing event',
      description:
        'Disassociates a list from a marketing event by marketing event id and ILS list id',
      operationId:
        'delete-/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}_disassociateByMarketingEventId',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          listId: Type.String({ examples: [null] }),
          marketingEventId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    describeRoute({
      tags: ['Event Attendees'],
      summary: 'Record Participants by ContactId with Marketing Event External Ids',
      description:
        'Records the participation of multiple HubSpot contacts in a Marketing Event using their HubSpot contact IDs.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
      operationId:
        'post-/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/create_recordByContactIds',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseSubscriberVidResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalEventId: Type.String({ examples: [null] }),
          subscriberState: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ externalAccountId: Type.Optional(Type.String({ examples: [null] })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    describeRoute({
      tags: ['Event Attendees'],
      summary: 'Record Participants by Email with Marketing Event External Ids',
      description:
        'Records the participation of multiple HubSpot contacts in a Marketing Event using their email addresses.\n\nIf a contact does not exist, it will be automatically created. The contactProperties field is used exclusively for creating new contacts and will not update properties of existing contacts.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
      operationId:
        'post-/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/email-create_recordByContactEmails',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseSubscriberEmailResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalEventId: Type.String({ examples: [null] }),
          subscriberState: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ externalAccountId: Type.Optional(Type.String({ examples: [null] })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/archive',
    describeRoute({
      tags: ['Batch'],
      summary: 'Delete Multiple Marketing Events by ObjectId',
      description:
        'Deletes multiple Marketing Events from the portal based on their objectId, if they exist.\n\nResponses:\n204: Returned if all specified Marketing Events were successfully deleted.\n207: Returned if some objectIds did not correspond to any existing Marketing Events.',
      operationId: 'post-/marketing/marketing-events/2026-09/batch/archive_archiveByObjectId',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(BatchInputMarketingEventPublicObjectIdDeleteRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/update',
    describeRoute({
      tags: ['Batch'],
      summary: 'Update Multiple Marketing Events by ObjectId',
      description:
        'Updates multiple Marketing Events on the portal based on their objectId, if they exist.',
      operationId: 'post-/marketing/marketing-events/2026-09/batch/update_updateByObjectId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BatchResponseMarketingEventPublicDefaultResponseV2Schema),
              ),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventPublicUpdateRequestFullV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a marketing event',
      description: 'Creates a new marketing event in HubSpot',
      operationId: 'post-/marketing/marketing-events/2026-09/events_create',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventDefaultResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator('json', toStandardSchemaV1(MarketingEventCreateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/delete',
    describeRoute({
      tags: ['Batch'],
      summary: 'Delete Multiple Marketing Events by External Ids',
      description:
        'Deletes multiple Marketing Events based on externalAccountId, externalEventId, and appId.\n\nOnly Marketing Events created by the same apps will be deleted; events from other apps cannot be removed by this endpoint. ',
      operationId: 'post-/marketing/marketing-events/2026-09/events/delete_archive',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventExternalUniqueIdentifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/search',
    describeRoute({
      tags: ['Identifiers'],
      summary: 'Find App-Specific Marketing Events by External Event Id',
      description:
        'Retrieves Marketing Events where the externalEventId matches the value provided in the request, limited to events created by the app making the request.\n\nMarketing Events created by other apps will not be included in the results.',
      operationId: 'get-/marketing/marketing-events/2026-09/events/search_doSearch',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseSearchPublicResponseWrapperNoPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ q: Type.String({ examples: [null] }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/upsert',
    describeRoute({
      tags: ['Batch'],
      summary: 'Create or Update Multiple Marketing Events',
      description:
        'Upserts multiple Marketing Events. If a Marketing Event with the specified ID already exists, it will be updated; otherwise, a new event will be created.\n\nOnly Marketing Events originally created by the same app can be updated.',
      operationId: 'post-/marketing/marketing-events/2026-09/events/upsert_upsert',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BatchResponseMarketingEventPublicDefaultResponseSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventCreateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get Marketing Event by External IDs',
      description:
        'Returns the details of a Marketing Event with the specified externalAccountId, externalEventId, if it exists.\n\nOnly Marketing Events created by the same app making the request can be retrieved.',
      operationId: 'get-/marketing/marketing-events/2026-09/events/{externalEventId}_getDetails',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventPublicReadResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create or update a marketing event',
      description:
        'Upserts a marketing event If there is an existing marketing event with the specified ID, it will be updated; otherwise a new event will be created.',
      operationId: 'put-/marketing/marketing-events/2026-09/events/{externalEventId}_upsert',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventPublicDefaultResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(MarketingEventCreateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete Marketing Event by External Ids',
      description:
        'Deletes the existing Marketing Event with the specified externalAccountId, externalEventId, if it exists.\n\nOnly Marketing Events created by the same app can be deleted.',
      operationId: 'delete-/marketing/marketing-events/2026-09/events/{externalEventId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update Marketing Event by External IDs',
      description:
        'Updates the details of an existing Marketing Event identified by its externalAccountId, externalEventId if it exists.\n\nOnly Marketing Events created by the same app can be updated.',
      operationId: 'patch-/marketing/marketing-events/2026-09/events/{externalEventId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventPublicDefaultResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(MarketingEventUpdateRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    describeRoute({
      tags: ['Event Status'],
      summary: 'Mark a marketing event as cancelled',
      description: 'Mark a marketing event as cancelled.',
      operationId:
        'post-/marketing/marketing-events/2026-09/events/{externalEventId}/cancel_cancel',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventDefaultResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    describeRoute({
      tags: ['Event Status'],
      summary: 'Mark a marketing event as completed',
      description: 'Mark a marketing event as completed',
      operationId:
        'post-/marketing/marketing-events/2026-09/events/{externalEventId}/complete_complete',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventDefaultResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(MarketingEventCompleteRequestParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    describeRoute({
      tags: ['Subscriber State Changes'],
      summary: 'Record a subscriber state by contact email',
      description:
        'Record a subscriber state between multiple HubSpot contacts and a marketing event, using contact email addresses. Note that the contact must already exist in HubSpot; a contact will not be created. The contactProperties field is used only when creating a new contact. These properties will not update existing contacts. ',
      operationId:
        'post-/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/email-upsert_upsertByContactEmail',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalEventId: Type.String({ examples: [null] }),
          subscriberState: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    describeRoute({
      tags: ['Subscriber State Changes'],
      summary: 'Record a subscriber state by contact ID',
      description:
        'Record a subscriber state between multiple HubSpot contacts and a marketing event, using HubSpot contact IDs. Note that the contact must already exist in HubSpot; a contact will not be created.',
      operationId:
        'post-/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/upsert_upsertByContactId',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalEventId: Type.String({ examples: [null] }),
          subscriberState: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ externalAccountId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    describeRoute({
      tags: ['Participant State'],
      summary: 'Read participations breakdown by Contact identifier',
      description: "Read Contact's participations by identifier - email or internal id.",
      operationId:
        'get-/marketing/marketing-events/2026-09/participations/contacts/{contactIdentifier}/breakdown_getParticipationsBreakdownByContactId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ contactIdentifier: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.String({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    describeRoute({
      tags: ['Participant State'],
      summary: 'Read participations counters by Marketing Event external identifier',
      description:
        "Read Marketing event's participations counters by externalAccountId and externalEventId pair.",
      operationId:
        'get-/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}_getParticipationsCountersByEventExternalId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttendanceCountersSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalAccountId: Type.String({ examples: [null] }),
          externalEventId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    describeRoute({
      tags: ['Participant State'],
      summary: 'Read participations breakdown by Marketing Event external identifier',
      description:
        "Read Marketing event's participations breakdown with optional filters by externalAccountId and externalEventId pair.",
      operationId:
        'get-/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}/breakdown_getParticipationsBreakdownByExternalEventId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          externalAccountId: Type.String({ examples: [null] }),
          externalEventId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          contactIdentifier: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.String({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId',
    describeRoute({
      tags: ['Participant State'],
      summary: 'Read participations counters by Marketing Event internal identifier',
      description:
        "Read Marketing event's participations counters by internal identifier marketingEventId.",
      operationId:
        'get-/marketing/marketing-events/2026-09/participations/{marketingEventId}_getParticipationsCountersByMarketingEventId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttendanceCountersSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          marketingEventId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId/breakdown',
    describeRoute({
      tags: ['Participant State'],
      summary: 'Read participations breakdown by Marketing Event internal identifier',
      description:
        "Read Marketing event's participations breakdown with optional filters by internal identifier marketingEventId.",
      operationId:
        'get-/marketing/marketing-events/2026-09/participations/{marketingEventId}/breakdown_getParticipationsBreakdownByMarketingEventId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalParticipationBreakdownSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          marketingEventId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          contactIdentifier: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.String({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:appId/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Retrieve the application settings',
      description: 'Retrieve the current settings for the application.',
      operationId: 'get-/marketing/marketing-events/2026-09/{appId}/settings_getAll',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDetailSettingsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:appId/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update the application settings',
      description: 'Create or update the current settings for the application.',
      operationId: 'post-/marketing/marketing-events/2026-09/{appId}/settings_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDetailSettingsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventDetailSettingsUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:externalEventId/identifiers',
    describeRoute({
      tags: ['Identifiers'],
      summary: 'Find Marketing Events by External Event Id',
      description:
        'This endpoint searches the portal for all Marketing Events whose externalEventId matches the value provided in the request.\n\nIt retrieves the objectId and additional event details for each matching Marketing Event.\n\nSince multiple Marketing Events can have the same externalEventId, the endpoint returns all matching results.\n\nNote: Marketing Events become searchable by externalEventId a few minutes after creation.',
      operationId:
        'get-/marketing/marketing-events/2026-09/{externalEventId}/identifiers_searchPortalEvents',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ externalEventId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/marketing-events/2026-09/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get Marketing Event by objectId',
      description:
        'Returns the details of a Marketing Event with the specified objectId, if it exists.',
      operationId: 'get-/marketing/marketing-events/2026-09/{objectId}_getByObjectId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventPublicReadResponseV2Schema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/marketing-events/2026-09/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete Marketing Event by objectId',
      description:
        'Deletes the existing Marketing Event with the specified objectId, if it exists.',
      operationId: 'delete-/marketing/marketing-events/2026-09/{objectId}_archiveByObjectId',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/marketing-events/2026-09/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update Marketing Event by objectId',
      description:
        'Updates the details of an existing Marketing Event identified by its objectId, if it exists.',
      operationId: 'patch-/marketing/marketing-events/2026-09/{objectId}_updateByObjectId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketingEventPublicDefaultResponseV2Schema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(MarketingEventPublicUpdateRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/create',
    describeRoute({
      tags: ['Event Attendees'],
      summary: 'Record Participants by ContactId with Marketing Event Object Id',
      description:
        'Records the participation of multiple HubSpot contacts in a Marketing Event using their HubSpot contact IDs.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
      operationId:
        'post-/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/create_recordByContactId',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseSubscriberVidResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String({ examples: [null] }),
          subscriberState: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/email-create',
    describeRoute({
      tags: ['Event Attendees'],
      summary: 'Record Participants by Email with Marketing Event Object Id',
      description:
        'Records the participation of multiple HubSpot contacts in a Marketing Event using their email addresses.\n\nIf a contact does not exist, it will be automatically created. The contactProperties field is used exclusively for creating new contacts and will not update properties of existing contacts.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
      operationId:
        'post-/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/email-create_recordByEmail',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseSubscriberEmailResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String({ examples: [null] }),
          subscriberState: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchInputMarketingEventEmailSubscriberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
