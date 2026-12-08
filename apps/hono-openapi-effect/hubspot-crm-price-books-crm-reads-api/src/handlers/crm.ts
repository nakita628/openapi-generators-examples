import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchReadInputSimplePublicObjectIdSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicObjectWithErrorsSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  SimplePublicObjectWithAssociationsSchema,
  ErrorResponse,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/:objectType',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve price books',
      description:
        'Read a page of objects of a specified type in your HubSpot account. You can control the data returned by specifying properties, associations, and whether to include archived records. This endpoint supports pagination through the use of a cursor token.',
      operationId: 'get-/crm/objects/2026-09/{objectType}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.tickets.read'] },
        { oauth2: ['crm.objects.deals.read'] },
        { oauth2: ['crm.objects.services.read'] },
        { oauth2: ['crm.objects.subscriptions.read'] },
        { oauth2: ['crm.objects.tickets.sensitive.read'] },
        { oauth2: ['crm.objects.orders.read'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.custom.sensitive.write.v2'] },
        { oauth2: ['crm.objects.tasks.read'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.forecasts.read'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.read'] },
        { oauth2: ['crm.objects.companies.sensitive.read.v2'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['media_bridge.read'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contracts.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.invoices.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.calls.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
        { oauth2: ['crm.objects.users.write'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.meetings.read'] },
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.users.read'] },
        { oauth2: ['crm.objects.orders.write'] },
        { oauth2: ['crm.objects.partner-services.read'] },
        { oauth2: ['crm.objects.partner-services.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.carts.write'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tasks.write'] },
        { oauth2: ['crm.objects.commercepayments.read'] },
        { oauth2: ['revenue.contracts.read'] },
        { oauth2: ['crm.objects.feedback_submissions.read'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.emails.write'] },
        { oauth2: ['crm.objects.subscriptions.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['cpq.price_books.read'] },
        { oauth2: ['crm.objects.meetings.write'] },
        { oauth2: ['crm.objects.invoices.read'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.read'] },
        { oauth2: ['crm.objects.quote_templates.read'] },
        { oauth2: ['crm.objects.custom.write'] },
        { oauth2: ['crm.objects.notes.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['e-commerce'] },
        { oauth2: ['crm.objects.appointments.read'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.calls.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.projects.sensitive.read'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.goals.read'] },
        { oauth2: ['crm.objects.line_items.read'] },
        { oauth2: ['crm.objects.partner-clients.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.deals.sensitive.read.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['crm.objects.leads.read'] },
        { oauth2: ['crm.objects.leads.write'] },
        { oauth2: ['crm.objects.carts.read'] },
        { oauth2: ['crm.objects.emails.read'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['crm.objects.partner-clients.read'] },
        { oauth2: ['crm.objects.courses.read'] },
        { oauth2: ['crm.objects.notes.read'] },
        { oauth2: ['crm.objects.listings.read'] },
        { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
        { oauth2: ['crm.objects.products.read'] },
        { oauth2: ['oauth'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
          associations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Retrieve a batch of price books',
      description:
        "Retrieve a batch of CRM objects by their internal IDs or unique property values. This endpoint allows you to specify the properties and their history to be included in the response. It is useful for efficiently fetching multiple objects' data in a single request.",
      operationId: 'post-/crm/objects/2026-09/{objectType}/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.tickets.read'] },
        { oauth2: ['crm.objects.deals.read'] },
        { oauth2: ['crm.objects.services.read'] },
        { oauth2: ['crm.objects.subscriptions.read'] },
        { oauth2: ['crm.objects.tickets.sensitive.read'] },
        { oauth2: ['crm.objects.orders.read'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.custom.sensitive.write.v2'] },
        { oauth2: ['crm.objects.tasks.read'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.forecasts.read'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.read'] },
        { oauth2: ['crm.objects.companies.sensitive.read.v2'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['media_bridge.read'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contracts.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.invoices.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.calls.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
        { oauth2: ['crm.objects.users.write'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.meetings.read'] },
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.users.read'] },
        { oauth2: ['crm.objects.orders.write'] },
        { oauth2: ['crm.objects.partner-services.read'] },
        { oauth2: ['crm.objects.partner-services.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.carts.write'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tasks.write'] },
        { oauth2: ['crm.objects.commercepayments.read'] },
        { oauth2: ['revenue.contracts.read'] },
        { oauth2: ['crm.objects.feedback_submissions.read'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.emails.write'] },
        { oauth2: ['crm.objects.subscriptions.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['cpq.price_books.read'] },
        { oauth2: ['crm.objects.meetings.write'] },
        { oauth2: ['crm.objects.invoices.read'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.read'] },
        { oauth2: ['crm.objects.quote_templates.read'] },
        { oauth2: ['crm.objects.custom.write'] },
        { oauth2: ['crm.objects.notes.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['e-commerce'] },
        { oauth2: ['crm.objects.appointments.read'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.calls.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.projects.sensitive.read'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.goals.read'] },
        { oauth2: ['crm.objects.line_items.read'] },
        { oauth2: ['crm.objects.partner-clients.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.deals.sensitive.read.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['crm.objects.leads.read'] },
        { oauth2: ['crm.objects.leads.write'] },
        { oauth2: ['crm.objects.carts.read'] },
        { oauth2: ['crm.objects.emails.read'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['crm.objects.partner-clients.read'] },
        { oauth2: ['crm.objects.courses.read'] },
        { oauth2: ['crm.objects.notes.read'] },
        { oauth2: ['crm.objects.listings.read'] },
        { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
        { oauth2: ['crm.objects.products.read'] },
        { oauth2: ['oauth'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchReadInputSimplePublicObjectIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a price book',
      description:
        'Read an object identified by `{objectId}`. By default, `{objectId}` refers to the internal object ID, but you can specify any unique property value using the `idProperty` query parameter. Use the `properties` query parameter to control which properties are returned in the response.',
      operationId: 'get-/crm/objects/2026-09/{objectType}/{objectId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SimplePublicObjectWithAssociationsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.tickets.read'] },
        { oauth2: ['crm.objects.deals.read'] },
        { oauth2: ['crm.objects.services.read'] },
        { oauth2: ['crm.objects.subscriptions.read'] },
        { oauth2: ['crm.objects.tickets.sensitive.read'] },
        { oauth2: ['crm.objects.orders.read'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.custom.sensitive.write.v2'] },
        { oauth2: ['crm.objects.tasks.read'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.forecasts.read'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.read'] },
        { oauth2: ['crm.objects.companies.sensitive.read.v2'] },
        { oauth2: ['crm.objects.tickets.sensitive.write'] },
        { oauth2: ['media_bridge.read'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contracts.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.invoices.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.calls.read'] },
        { oauth2: ['crm.objects.deal_splits.write'] },
        { oauth2: ['crm.objects.users.write'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.meetings.read'] },
        { oauth2: ['crm.objects.deal_splits.read'] },
        { oauth2: ['crm.objects.users.read'] },
        { oauth2: ['crm.objects.orders.write'] },
        { oauth2: ['crm.objects.partner-services.read'] },
        { oauth2: ['crm.objects.partner-services.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.carts.write'] },
        { oauth2: ['crm.objects.tickets.highly_sensitive.write'] },
        { oauth2: ['crm.objects.tasks.write'] },
        { oauth2: ['crm.objects.commercepayments.read'] },
        { oauth2: ['revenue.contracts.read'] },
        { oauth2: ['crm.objects.feedback_submissions.read'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.emails.write'] },
        { oauth2: ['crm.objects.subscriptions.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['cpq.price_books.read'] },
        { oauth2: ['crm.objects.meetings.write'] },
        { oauth2: ['crm.objects.invoices.read'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.read'] },
        { oauth2: ['crm.objects.quote_templates.read'] },
        { oauth2: ['crm.objects.custom.write'] },
        { oauth2: ['crm.objects.notes.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['e-commerce'] },
        { oauth2: ['crm.objects.appointments.read'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.calls.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.projects.sensitive.read'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.goals.read'] },
        { oauth2: ['crm.objects.line_items.read'] },
        { oauth2: ['crm.objects.partner-clients.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.deals.sensitive.read.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['crm.objects.leads.read'] },
        { oauth2: ['crm.objects.leads.write'] },
        { oauth2: ['crm.objects.carts.read'] },
        { oauth2: ['crm.objects.emails.read'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['crm.objects.partner-clients.read'] },
        { oauth2: ['crm.objects.courses.read'] },
        { oauth2: ['crm.objects.notes.read'] },
        { oauth2: ['crm.objects.listings.read'] },
        { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
        { oauth2: ['crm.objects.products.read'] },
        { oauth2: ['oauth'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
          associations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          propertiesWithHistory: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
