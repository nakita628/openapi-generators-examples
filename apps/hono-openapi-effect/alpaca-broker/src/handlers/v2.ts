import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AdminActionAcatsStatusSchema,
  AdminActionLegacyNoteSchema,
  AdminActionLiquidationSchema,
  AdminActionTransactionCancelSchema,
  IPOEventSchema,
  JournalStatusEventV2Schema,
  RebalancerEventSchema,
  StatusFundingEventSchema,
  SystemEventV2Schema,
  TradeUpdateEventV2Schema,
  ClockRespSchema,
  MarketSchema,
  PublicCalendarRespSchema,
  _400Response,
  _429Response,
  _500Response,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/calendar/:market',
    describeRoute({
      description: 'This endpoint returns the market calendar.',
      operationId: 'Calendar',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCalendarRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get Market Calendar',
      tags: ['Calendar'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ market: MarketSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          timezone: Schema.optionalKey(Schema.Literal('UTC')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clock',
    describeRoute({
      description:
        "This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc.\n",
      operationId: 'Clock',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClockRespSchema)) },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get Market Clock',
      tags: ['Calendar'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          markets: Schema.optionalKey(Schema.String),
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/admin-actions',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nThis endpoint streams events related to administrative actions performed by our systems.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nWarning: Currently OAS-3 doesn't have full support for representing SSE style responses from an API.\n\nIn case the client code is generated from this OAS spec, don't specify a `since` and `until` there is a good chance the generated clients will hang forever waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific endpoint until the OAS-3 standards come to a consensus on how to represent this behavior in OAS-3.\n\n---\n\n###  Comment messages\nAccording to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.\n\n#####  Slow client\n\nThe server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`\n\n##### Internal server error\n\nAn error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`\n\n---\n\n**Event Types**\n\n- **LegacyNote:** Old free text based admin notes\n- **Liquidation:** Event for a position liquidation which initialized by an admin\n- **TransactionCancel:** Event for a manually cancelled transaction\n- **AcatsStatus:** Event for a status change of an ACATS transfer (`type: acats_status_admin_event`, `category: acats`). Only sent to correspondents with ACATS API access.",
      operationId: 'subscribeToAdminActionSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Union([
                      (() => {
                        const M0 = AdminActionLegacyNoteSchema
                        const M1 = Schema.Struct({
                          type: Schema.Literals(['legacy_note_admin_event', 'note_admin_event']),
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = AdminActionLiquidationSchema
                        const M1 = Schema.Struct({
                          type: Schema.Literal('liquidation_admin_event'),
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = AdminActionTransactionCancelSchema
                        const M1 = Schema.Struct({
                          type: Schema.Literal('transaction_cancel_admin_event'),
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                      (() => {
                        const M0 = AdminActionAcatsStatusSchema
                        const M1 = Schema.Struct({
                          type: Schema.Literal('acats_status_admin_event'),
                        })
                        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                          Schema.is(M0)(input) && Schema.is(M1)(input)
                        return Schema.Unknown.pipe(
                          Schema.decodeTo(Schema.declare(isAll), {
                            decode: SchemaGetter.transformEffect((input) =>
                              Effect.all([
                                Schema.decodeUnknownEffect(M0)(input),
                                Schema.decodeUnknownEffect(M1)(input),
                              ]).pipe(
                                Effect.mapError((error) => error.issue),
                                Effect.flatMap((values) => {
                                  const merged = values.every(
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
                                  )
                                    ? Object.assign({}, ...values)
                                    : values[0]
                                  return isAll(merged)
                                    ? Effect.succeed(merged)
                                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                }),
                              ),
                            ),
                            encode: SchemaGetter.passthrough({ strict: false }),
                          }),
                        )
                      })(),
                    ]),
                  ),
                ),
              ),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Admin Action Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/funding/status',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to funding status updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.",
      operationId: 'subscribeToFundingStatusSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StatusFundingEventSchema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Funding Status Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/ipos',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to IPO offering lifecycle updates as they happen - including new offerings, offering updates, prospectus availability, the 60-minute pricing window, account-scoped allocation results, and offering cancellations.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\n---\n\n**Event types**\n\nEach event has a `verb` field that determines the shape of `payload`. See the `IPOEvent` schema for the full payload structure for each verb.\n\n- `Offering` - initial publication of an offering (system-wide).\n- `OfferingUpdate` - update to a previously published offering (system-wide).\n- `Prospectus` - prospectus document is now available (system-wide).\n- `SixtyMinMail` - 60-minute pricing window has opened, no new orders accepted (system-wide).\n- `Allocation` - final allocation result for a specific account. **Account-scoped** - `account_id` and `correspondent` are populated.\n- `OfferingCancellation` - offering was cancelled. **No `payload` field is present.**\n\nUse the `offering_reference` field on each event to fetch the full offering metadata via [`GET /v1/ipos/{offering_reference}`](#operation/getIPOOffering).\n\n---\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\n\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToIPOEventsSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              examples: {
                Allocation: { $ref: '#/components/examples/IPOEventAllocation' },
                Offering: { $ref: '#/components/examples/IPOEventOffering' },
                OfferingCancellation: {
                  $ref: '#/components/examples/IPOEventOfferingCancellation',
                },
                OfferingUpdate: { $ref: '#/components/examples/IPOEventOfferingUpdate' },
                Prospectus: { $ref: '#/components/examples/IPOEventProspectus' },
                SixtyMinMail: { $ref: '#/components/examples/IPOEventSixtyMinMail' },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPOEventSchema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to IPO Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/journals/status',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to journal status updates as they get processed by our backoffice.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nThere is no compatibility between /v1/events/journals/status and /v2/events/journals/status, the ids (ulid) are always different, and the number of events might also different\n\nPlease note that the new `/v2` endpoint, is the same as, and was originally available under `/v2beta1`.\nWe encourage all customers to adjust their codebase from that interim beta endpoint to the `/v2` stable endpoint.\nIn the near future we will setup permanent redirect from `/v2beta1` to `/v2` before we completely remove the beta endpoint.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToJournalStatusV2SSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JournalStatusEventV2Schema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Journal Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/rebalancer',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nThis stream is correspondent-scoped and v2-only. A subscriber receives rebalancer events for their own correspondent. Every `event_id` is a ULID.\n\nYou can listen to portfolio status changes, portfolio run creation, and portfolio run status changes.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\n\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n- the `Last-Event-Id` request header, when present, is used as `since_id` and takes precedence over the `since_id` query parameter. Combining it with `since` returns an error, the same as sending `since` and `since_id` together.\n- `since` and `until` select events by the time encoded in `event_id` (when the event was emitted), not by `at`. To resume reliably, use `since_id` or `Last-Event-Id`.\n\n---\n\n**Event types**\n\n`event_type` selects the payload:\n\n- `portfolio.status_changed` carries the portfolio snapshot. Weights and rebalance conditions are included. `symbol` is always present on a weight and is `null` for cash.\n- `run.created` and `run.status_changed` both carry the full run snapshot: `id`, `account_id`, `portfolio_id`, `type`, `initiated_from`, `status`, `reason`, `created_at`, `updated_at`, `completed_at`, and `canceled_at`. `weights`, `orders`, `failed_orders`, and `skipped_orders` are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.\n- Run `status` on this stream is `QUEUED`, `IN_PROGRESS`, `CANCELED`, `ERROR`, `TIMEOUT`, `COMPLETED_ADJUSTED`, or `COMPLETED_SUCCESS`. `CANCELED_MID_RUN` is not sent.\n\n`correspondent` is not included in the event JSON.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToRebalancerEventsSSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              examples: {
                PortfolioStatusChanged: {
                  $ref: '#/components/examples/RebalancerEventPortfolioStatusChanged',
                },
                RunCreated: { $ref: '#/components/examples/RebalancerEventRunCreated' },
                RunStatusChanged: { $ref: '#/components/examples/RebalancerEventRunStatusChanged' },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RebalancerEventSchema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Rebalancer Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'last-event-id': Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/system',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to system event updates as they happen in our backend.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\n- `until` and `until_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToSystemEventV2SSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SystemEventV2Schema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to System Events (SSE)',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/trades',
    describeRoute({
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to events related to trade updates. Most market trades sent during market hours are filled instantly; you can listen to limit order updates through this endpoint.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since` and `since_id` can't be used at the same time\nBehavior:\n- if `since` or `since_id` not specified this will not return any historic data\n- if `until` or `until_id` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n\n---\n\n**Legacy trade events API deprecation**\n\nThe legacy v1 trade events endpoint has been fully deprecated and is no longer available. Use `/v2/events/trades` for all trade event integrations.\n\n---\n\n###  Comment messages\nAccording to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.\n\n#####  Slow client\n\nThe server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`\n\n##### Internal server error\n\nAn error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`\n\n---\n\n**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the timestamp field changes for each type; the meanings have been specified here for which types the timestamp field will be present.\n\n- `accepted` Sent when an order is received and accepted by Alpaca\n- `pending_new` Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `new` Sent when an order has been routed to exchanges for execution.\n- `fill` Sent when your order has been completely filled.\n  - timestamp: The time at which the order was filled.\n- `partial_fill` Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - timestamp: The time at which the shares were filled.\n- `canceled` Sent when your requested cancellation of an order is processed.\n  - timestamp: The time at which the order was canceled.\n- `expired` Sent when an order has reached the end of its lifespan, as determined by the order's time in force value.\n  - timestamp: The time at which the order expired.\n- `done_for_day` Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced` Sent when your requested replacement of an order is processed.\n  - timestamp: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected` Sent when your order has been rejected.\n  - timestamp: The time at which the rejection occurred.\n- `held` For multi-leg orders, the secondary orders (stop loss, take profit) will enter this state while waiting to be triggered.\n- `stopped` Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel` Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace` Sent when the order is awaiting replacement.\n- `calculated` Sent when the order has been completed for the day - it is either filled or done_for_day - but remaining settlement calculations are still pending.\n- `suspended` Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected` Sent when the order replace has been rejected.\n- `order_cancel_rejected` Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled (\"busted\") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.",
      operationId: 'subscribeToTradeV2SSE',
      responses: {
        '200': {
          content: {
            'text/event-stream': {
              examples: {
                'Bracket-leg-new': {
                  $ref: '#/components/examples/TradeUpdateEventV2BracketLegNew',
                },
                'MultilegOptions-fill': {
                  $ref: '#/components/examples/TradeUpdateEventV2MultilegOptionsFill',
                },
                new: { $ref: '#/components/examples/TradeUpdateEventV2New' },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TradeUpdateEventV2Schema))),
            },
          },
          description:
            'Connected. Events will now start streaming as long as you keep the connection open.',
        },
      },
      summary: 'Subscribe to Trade Events (SSE)',
      tags: ['Events', 'Trading'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
