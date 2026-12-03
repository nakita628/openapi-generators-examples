import { t, type UnwrapSchema } from 'elysia'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../../components/schemas'

export const OcsModel = {
  directGetUrlHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  directGetUrlBody: t.Object({
    fileId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'ID of the file',
    }),
    expirationTime: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Duration until the link expires',
      }),
    ),
  }),
  directGetUrlResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ url: t.String() }) }),
  }),
  directGetUrlResponse400: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  directGetUrlResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  directGetUrlResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  directGetUrlResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  federatedCalendarGetPendingHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  federatedCalendarGetPendingResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(PendingFederatedCalendarSchema) }),
  }),
  federatedCalendarGetPendingResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  federatedCalendarAcceptParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  federatedCalendarAcceptHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  federatedCalendarAcceptResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federatedCalendarAcceptResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federatedCalendarAcceptResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federatedCalendarDeclineParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  federatedCalendarDeclineHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  federatedCalendarDeclineResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federatedCalendarDeclineResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federatedCalendarDeclineResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  upcomingEventsGetEventsQuery: t.Object({
    location: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  upcomingEventsGetEventsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  upcomingEventsGetEventsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ events: t.Array(UpcomingEventSchema) }),
    }),
  }),
  upcomingEventsGetEventsResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  outOfOfficeGetCurrentOutOfOfficeDataParams: t.Object({ userId: t.String() }),
  outOfOfficeGetCurrentOutOfOfficeDataHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  outOfOfficeGetCurrentOutOfOfficeDataResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }),
  }),
  outOfOfficeGetCurrentOutOfOfficeDataResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  outOfOfficeGetCurrentOutOfOfficeDataResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  outOfOfficeGetOutOfOfficeParams: t.Object({ userId: t.String() }),
  outOfOfficeGetOutOfOfficeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  outOfOfficeGetOutOfOfficeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }),
  }),
  outOfOfficeGetOutOfOfficeResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  outOfOfficeGetOutOfOfficeResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  outOfOfficeSetOutOfOfficeParams: t.Object({ userId: t.String() }),
  outOfOfficeSetOutOfOfficeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  outOfOfficeSetOutOfOfficeBody: t.Object({
    firstDay: t.String({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
    lastDay: t.String({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
    status: t.String({ description: 'Short text that is set as user status during the absence' }),
    message: t.String({
      description: 'Longer multiline message that is shown to others during the absence',
    }),
    replacementUserId: t.Optional(
      t.Union([t.String({ description: 'User id of the replacement user' }), t.Null()]),
    ),
  }),
  outOfOfficeSetOutOfOfficeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }),
  }),
  outOfOfficeSetOutOfOfficeResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['firstDay', 'statusLength'], { default: undefined }) }),
    }),
  }),
  outOfOfficeSetOutOfOfficeResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  outOfOfficeSetOutOfOfficeResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  outOfOfficeClearOutOfOfficeParams: t.Object({ userId: t.String() }),
  outOfOfficeClearOutOfOfficeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  outOfOfficeClearOutOfOfficeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  outOfOfficeClearOutOfOfficeResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  calendarExportExportHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  calendarExportExportBody: t.Object({
    target: t.String({ description: 'calendar id' }),
    type: t.Optional(t.Union([t.String({ description: 'data format', default: null }), t.Null()])),
    options: t.Optional(
      t.Object(
        {
          rangeStart: t.String(),
          rangeCount: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
        },
        { description: 'configuration options', default: null },
      ),
    ),
    user: t.Optional(
      t.Union([t.String({ description: 'system user id', default: null }), t.Null()]),
    ),
  }),
  calendarExportExportResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.Optional(t.String({ minLength: 1 })) }),
    }),
  }),
  calendarExportExportResponse401: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ error: t.Optional(t.String({ minLength: 1 })) }),
      }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  calendarImportImportHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  calendarImportImportBody: t.Object({
    transaction: t.String({ description: 'client generated transaction id' }),
    target: t.String({ description: 'calendar id' }),
    options: t.Object(
      {
        format: t.Optional(t.String()),
        validation: t.Optional(t.UnionEnum([0, 1, 2], { default: undefined })),
        errors: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
        supersede: t.Optional(t.Boolean()),
        showCreated: t.Optional(t.Boolean()),
        showUpdated: t.Optional(t.Boolean()),
        showSkipped: t.Optional(t.Boolean()),
        showErrors: t.Optional(t.Boolean()),
      },
      { description: 'configuration options' },
    ),
    data: t.String({ description: 'calendar data' }),
    user: t.Optional(
      t.Union([t.String({ description: 'system user id', default: null }), t.Null()]),
    ),
  }),
  calendarImportImportResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.Optional(t.String({ minLength: 1 })) }),
    }),
  }),
  calendarImportImportResponse401: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ error: t.Optional(t.String({ minLength: 1 })) }),
      }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  contactsImportImportHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  contactsImportImportBody: t.Object({
    transaction: t.String({ description: 'client generated transaction id' }),
    target: t.String({ description: 'address book id' }),
    options: t.Object(
      {
        format: t.Optional(t.String()),
        validation: t.Optional(t.UnionEnum([0, 1, 2], { default: undefined })),
        errors: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
        supersede: t.Optional(t.Boolean()),
      },
      { description: 'configuration options' },
    ),
    data: t.String({ description: 'contacts data' }),
    user: t.Optional(
      t.Union([t.String({ description: 'system user id', default: null }), t.Null()]),
    ),
  }),
  contactsImportImportResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.Optional(t.String({ minLength: 1 })) }),
    }),
  }),
  contactsImportImportResponse401: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ error: t.Optional(t.String({ minLength: 1 })) }),
      }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
