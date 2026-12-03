import { t, type UnwrapSchema } from 'elysia'

export const MarketingModel = {
  getMarketingMarketingEvents202609MarketingMarketingEventsV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 10,
      }),
    ),
  }),
  getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsGetAllByExternalAccountAndEventIdsParams:
    t.Object({
      externalAccountId: t.String({ example: null }),
      externalEventId: t.String({ example: null }),
    }),
  putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdAssociateByExternalAccountAndEventIdsParams:
    t.Object({
      externalAccountId: t.String({ example: null }),
      externalEventId: t.String({ example: null }),
      listId: t.String({ example: null }),
    }),
  deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdDisassociateByExternalAccountAndEventIdsParams:
    t.Object({
      externalAccountId: t.String({ example: null }),
      externalEventId: t.String({ example: null }),
      listId: t.String({ example: null }),
    }),
  getMarketingMarketingEvents202609AssociationsMarketingEventIdListsGetAllByMarketingEventIdParams:
    t.Object({ externalAccountId: t.String({ example: null }) }),
  putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdAssociateByMarketingEventIdParams:
    t.Object({
      listId: t.String({ example: null }),
      externalAccountId: t.String({ example: null }),
    }),
  deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdDisassociateByMarketingEventIdParams:
    t.Object({
      listId: t.String({ example: null }),
      externalAccountId: t.String({ example: null }),
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateRecordByContactIdsParams:
    t.Object({
      externalEventId: t.String({ example: null }),
      subscriberState: t.String({ example: null }),
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateRecordByContactIdsQuery:
    t.Object({ externalAccountId: t.Optional(t.String({ example: null })) }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateRecordByContactEmailsParams:
    t.Object({
      externalEventId: t.String({ example: null }),
      subscriberState: t.String({ example: null }),
    }),
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateRecordByContactEmailsQuery:
    t.Object({ externalAccountId: t.Optional(t.String({ example: null })) }),
  getMarketingMarketingEvents202609EventsSearchDoSearchQuery: t.Object({
    q: t.String({ example: null }),
  }),
  getMarketingMarketingEvents202609EventsExternalEventIdGetDetailsParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  getMarketingMarketingEvents202609EventsExternalEventIdGetDetailsQuery: t.Object({
    externalAccountId: t.String({ example: null }),
  }),
  putMarketingMarketingEvents202609EventsExternalEventIdUpsertParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  deleteMarketingMarketingEvents202609EventsExternalEventIdArchiveParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  deleteMarketingMarketingEvents202609EventsExternalEventIdArchiveQuery: t.Object({
    externalAccountId: t.String({ example: null }),
  }),
  patchMarketingMarketingEvents202609EventsExternalEventIdUpdateParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  patchMarketingMarketingEvents202609EventsExternalEventIdUpdateQuery: t.Object({
    externalAccountId: t.String({ example: null }),
  }),
  postMarketingMarketingEvents202609EventsExternalEventIdCancelCancelParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  postMarketingMarketingEvents202609EventsExternalEventIdCancelCancelQuery: t.Object({
    externalAccountId: t.String({ example: null }),
  }),
  postMarketingMarketingEvents202609EventsExternalEventIdCompleteCompleteParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  postMarketingMarketingEvents202609EventsExternalEventIdCompleteCompleteQuery: t.Object({
    externalAccountId: t.String({ example: null }),
  }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertUpsertByContactEmailParams:
    t.Object({
      externalEventId: t.String({ example: null }),
      subscriberState: t.String({ example: null }),
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertUpsertByContactEmailQuery:
    t.Object({ externalAccountId: t.String({ example: null }) }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertUpsertByContactIdParams:
    t.Object({
      externalEventId: t.String({ example: null }),
      subscriberState: t.String({ example: null }),
    }),
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertUpsertByContactIdQuery:
    t.Object({ externalAccountId: t.String({ example: null }) }),
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownGetParticipationsBreakdownByContactIdParams:
    t.Object({ contactIdentifier: t.String({ example: null }) }),
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownGetParticipationsBreakdownByContactIdQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      limit: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          default: 10,
        }),
      ),
      state: t.Optional(t.String({ example: null })),
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdGetParticipationsCountersByEventExternalIdParams:
    t.Object({
      externalAccountId: t.String({ example: null }),
      externalEventId: t.String({ example: null }),
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownGetParticipationsBreakdownByExternalEventIdParams:
    t.Object({
      externalAccountId: t.String({ example: null }),
      externalEventId: t.String({ example: null }),
    }),
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownGetParticipationsBreakdownByExternalEventIdQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      contactIdentifier: t.Optional(t.String({ example: null })),
      limit: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          default: 10,
        }),
      ),
      state: t.Optional(t.String({ example: null })),
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdGetParticipationsCountersByMarketingEventIdParams:
    t.Object({
      externalAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownGetParticipationsBreakdownByMarketingEventIdParams:
    t.Object({
      externalAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownGetParticipationsBreakdownByMarketingEventIdQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      contactIdentifier: t.Optional(t.String({ example: null })),
      limit: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          default: 10,
        }),
      ),
      state: t.Optional(t.String({ example: null })),
    }),
  getMarketingMarketingEvents202609AppIdSettingsGetAllParams: t.Object({
    externalEventId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  postMarketingMarketingEvents202609AppIdSettingsUpdateParams: t.Object({
    externalEventId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getMarketingMarketingEvents202609ExternalEventIdIdentifiersSearchPortalEventsParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  getMarketingMarketingEvents202609ObjectIdGetByObjectIdParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  deleteMarketingMarketingEvents202609ObjectIdArchiveByObjectIdParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  patchMarketingMarketingEvents202609ObjectIdUpdateByObjectIdParams: t.Object({
    externalEventId: t.String({ example: null }),
  }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateRecordByContactIdParams:
    t.Object({
      externalEventId: t.String({ example: null }),
      subscriberState: t.String({ example: null }),
    }),
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateRecordByEmailParams:
    t.Object({
      externalEventId: t.String({ example: null }),
      subscriberState: t.String({ example: null }),
    }),
} as const

export type MarketingModel = {
  [k in keyof typeof MarketingModel]: UnwrapSchema<(typeof MarketingModel)[k]>
}
