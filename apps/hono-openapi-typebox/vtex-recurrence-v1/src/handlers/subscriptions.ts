import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddrecurrenceitemRequestSchema,
  ReindexrecurrenceRequestSchema,
  UpdatepartialrecurrenceRequestSchema,
  UpdaterecurrenceRequestSchema,
  UpdaterecurrencesettingsRequestSchema,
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
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['{{email}}'] })),
          cycleStatus: Type.Optional(Type.String({ examples: ['{{cycleStatus}}'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdaterecurrenceRequestSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdaterecurrencesettingsRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ recurrenceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ recurrenceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatepartialrecurrenceRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ recurrenceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ recurrenceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(AddrecurrenceitemRequestSchema, { description: '' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ recurrenceId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(ReindexrecurrenceRequestSchema, { description: '' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ recurrenceid: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
