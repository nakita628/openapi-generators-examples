import { t, type UnwrapSchema } from 'elysia'
import {
  CollectionsSortSchema,
  CommentsSortSchema,
  IssuesFilterSchema,
  TicketsSortSchema,
} from '../../components/schemas'

export const IssueTrackingModel = {
  collectionsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    sort: t.Optional(CollectionsSortSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionsOneParams: t.Object({ collection_id: t.String({ example: 'apideck-io' }) }),
  collectionsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTagsAllParams: t.Object({ collection_id: t.String({ example: 'apideck-io' }) }),
  collectionTagsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionTagsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketsAllParams: t.Object({ collection_id: t.String({ example: 'apideck-io' }) }),
  collectionTicketsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    sort: t.Optional(TicketsSortSchema),
    filter: t.Optional(IssuesFilterSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionTicketsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketsAddParams: t.Object({ collection_id: t.String({ example: 'apideck-io' }) }),
  collectionTicketsAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  collectionTicketsAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketsOneParams: t.Object({
    ticket_id: t.String(),
    collection_id: t.String({ example: 'apideck-io' }),
  }),
  collectionTicketsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionTicketsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketsDeleteParams: t.Object({
    ticket_id: t.String(),
    collection_id: t.String({ example: 'apideck-io' }),
  }),
  collectionTicketsDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  collectionTicketsDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketsUpdateParams: t.Object({
    ticket_id: t.String(),
    collection_id: t.String({ example: 'apideck-io' }),
  }),
  collectionTicketsUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  collectionTicketsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketCommentsAllParams: t.Object({
    collection_id: t.String({ example: 'apideck-io' }),
    ticket_id: t.String(),
  }),
  collectionTicketCommentsAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    sort: t.Optional(CommentsSortSchema),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionTicketCommentsAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketCommentsAddParams: t.Object({
    collection_id: t.String({ example: 'apideck-io' }),
    ticket_id: t.String(),
  }),
  collectionTicketCommentsAddQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  collectionTicketCommentsAddHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketCommentsOneParams: t.Object({
    id: t.String(),
    collection_id: t.String({ example: 'apideck-io' }),
    ticket_id: t.String(),
  }),
  collectionTicketCommentsOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionTicketCommentsOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketCommentsDeleteParams: t.Object({
    id: t.String(),
    collection_id: t.String({ example: 'apideck-io' }),
    ticket_id: t.String(),
  }),
  collectionTicketCommentsDeleteQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  collectionTicketCommentsDeleteHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionTicketCommentsUpdateParams: t.Object({
    id: t.String(),
    collection_id: t.String({ example: 'apideck-io' }),
    ticket_id: t.String(),
  }),
  collectionTicketCommentsUpdateQuery: t.Object({ raw: t.Optional(t.Boolean({ default: false })) }),
  collectionTicketCommentsUpdateHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionUsersAllParams: t.Object({ collection_id: t.String({ example: 'apideck-io' }) }),
  collectionUsersAllQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 20 })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionUsersAllHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
  collectionUsersOneParams: t.Object({
    collection_id: t.String({ example: 'apideck-io' }),
    id: t.String(),
  }),
  collectionUsersOneQuery: t.Object({
    raw: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  collectionUsersOneHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.Optional(t.String()),
  }),
} as const

export type IssueTrackingModel = {
  [k in keyof typeof IssueTrackingModel]: UnwrapSchema<(typeof IssueTrackingModel)[k]>
}
