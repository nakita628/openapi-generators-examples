import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddrecurrenceitemRequestSchema,
  ReindexrecurrenceRequestSchema,
  UpdatepartialrecurrenceRequestSchema,
  UpdaterecurrenceRequestSchema,
  UpdaterecurrencesettingsRequestSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves a given Subscription (formerly recurrence). There are three options of filtering your Subscruptions v1. It's possible to get a list of all Subscriptions v1, by not adding any query params to your request, and simply executing a call to the url. It is also possible to list the Subscriptions by email, filtering by the email query param. And finnally, it is possible to list recurrences with failures on the last execution cycle, filtering by the cycleStatus query param.",
      operationId: 'GetRecurrencebyemail',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get Subscriptions',
      tags: ['Miscellaneous'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{email}}'] })),
          cycleStatus: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{cycleStatus}}'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions',
    describeRoute({
      deprecated: false,
      description: 'Updates details of a given Subscription (formerly recurrence).',
      operationId: 'Updaterecurrence',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Update Subscription',
      tags: ['Miscellaneous'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdaterecurrenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/me',
    describeRoute({
      deprecated: false,
      description: 'Lists details of your self Subscription (formerly Recurrence).',
      operationId: 'Getselfrecurrence',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get self Subscription',
      tags: ['Miscellaneous'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/settings',
    describeRoute({
      deprecated: false,
      description: "Retrieves your store's Subscriptions' (formerly recurrence) settings.",
      operationId: 'Getrecurrencesettings',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get Subscription settings',
      tags: ['Miscellaneous'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/settings',
    describeRoute({
      deprecated: false,
      description:
        "Updates the Subscriptions' (formerly Recurrence) settings of your store by salesChannel and defaultSLA.",
      operationId: 'Updaterecurrencesettings',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Update Subscription settings',
      tags: ['Miscellaneous'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdaterecurrencesettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a given Subscription (formerly recurrence) by recurrenceId.',
      operationId: 'GetRecurrencebyrecurrenceId',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get Subscription by recurrenceId',
      tags: ['Miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:recurrenceId',
    describeRoute({
      deprecated: false,
      description: 'Updates partial information of a given subscription (formerly Recurrence).',
      operationId: 'Updatepartialrecurrence',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Update partial Subscription',
      tags: ['Miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatepartialrecurrenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceId/addresses',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the addresses attached to a given subscription (formerly recurrence) by recurrenceId.',
      operationId: 'Getrecurrenceaddresses',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get Subscription addresses',
      tags: ['Miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:recurrenceId/items',
    describeRoute({
      deprecated: false,
      description: 'Adds an item to a Subscription (formerly Recurrence).',
      operationId: 'Addrecurrenceitem',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Add Subscription item',
      tags: ['Miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(AddrecurrenceitemRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:recurrenceId/reindex',
    describeRoute({
      deprecated: false,
      description:
        'Alters the frequency of a given Subscription (formerly Recurrence) by changing period and interval.',
      operationId: 'Reindexrecurrence',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Reindex Subscription',
      tags: ['Miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recurrenceId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(ReindexrecurrenceRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:recurrenceid/accounts',
    describeRoute({
      deprecated: false,
      description:
        'Lists payment accounts of a given Subscription (formerly Recurrence) by recurrenceId.',
      operationId: 'Getpaymentaccounts',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get payment accounts',
      tags: ['Miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recurrenceid: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
