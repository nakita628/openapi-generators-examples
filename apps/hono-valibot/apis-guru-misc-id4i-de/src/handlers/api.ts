import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AddApiKeyPrivilegeRequestSchema,
  AddPartnerRequestSchema,
  ApiKeyChangeRequestSchema,
  ApiKeyCreationRequestSchema,
  ChangeRoleRequestSchema,
  CreateCollectionRequestSchema,
  CreateGuidRequestSchema,
  DocumentUpdateSchema,
  GuidSchema,
  GuidAliasSchema,
  GuidCollectionSchema,
  HistoryItemSchema,
  HistoryItemUpdateSchema,
  ImportGS1CodesRequestSchema,
  ListOfId4nsSchema,
  OrganizationSchema,
  OrganizationAddressSchema,
  OrganizationUpdateSchema,
  OrganizationUserInvitationListRequestSchema,
  QueueUpdateRequestSchema,
  RemoveApiKeyPrivilegeRequestSchema,
  RemovePartnerRequestSchema,
  RoutingFileRequestSchema,
  SendCustomMessageSchema,
  TransferReceiveInfoSchema,
  TransferSendInfoSchema,
  VisibilitySchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/apikeys',
    sValidator(
      'query',
      v.partial(
        v.object({
          organizationId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/apikeys', sValidator('json', ApiKeyCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/apikeys/privileges',
    sValidator(
      'query',
      v.partial(
        v.object({
          id4nConcerning: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/apikeys/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/apikeys/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', ApiKeyChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/apikeys/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/apikeys/:key/privileges',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys/:key/privileges',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', AddApiKeyPrivilegeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key/privileges',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', RemoveApiKeyPrivilegeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    sValidator('param', v.object({ key: v.string(), privilege: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    sValidator('param', v.object({ key: v.string(), privilege: v.string() })),
    sValidator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    sValidator('param', v.object({ key: v.string(), privilege: v.string() })),
    sValidator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId/positions',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/changelog/organization/:organizationId/',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        messageMimeType: v.optional(v.string(), 'text/mustache'),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/collections', sValidator('json', CreateCollectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/collections/:id4n', sValidator('param', v.object({ id4n: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/collections/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/collections/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', GuidCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n/elements',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          organizationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections/:id4n/elements',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id4n/elements',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', ListOfId4nsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/countries',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          owner: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId',
    sValidator('param', v.object({ organizationId: v.string(), id4n: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          owner: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:id4n/:organizationId',
    sValidator('param', v.object({ organizationId: v.string(), id4n: v.string() })),
    sValidator('form', v.object({ content: v.pipe(v.file(), v.description('content')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/:id4n/:organizationId',
    sValidator('param', v.object({ organizationId: v.string(), id4n: v.string() })),
    sValidator('form', v.object({ content: v.pipe(v.file(), v.description('content')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    sValidator('json', DocumentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/guids', sValidator('json', CreateGuidRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/guids/withoutCollection',
    sValidator(
      'query',
      v.object({
        organizationId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/guids/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/guids/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', GuidSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.object({
        includePrivate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        organization: v.optional(v.string()),
        type: v.optional(
          v.union([
            v.literal('CREATED'),
            v.literal('DESTROYED'),
            v.literal('RECYCLED'),
            v.literal('SHIPMENT_PREPARED'),
            v.literal('STORED'),
            v.literal('RETRIEVED_FROM_STORAGE'),
            v.literal('PACKAGED'),
            v.literal('DISPATCHED'),
            v.literal('RECEIVED'),
            v.literal('DELIVERY_REFUSED'),
            v.literal('REPROCESSING_STARTED'),
            v.literal('REPROCESSING_STEP_STARTED'),
            v.literal('REPROCESSING_STEP_CANCELLED'),
            v.literal('REPROCESSING_STEP_FINISHED'),
            v.literal('REPROCESSING_CANCELLED'),
            v.literal('REPROCESSING_FINISHED'),
            v.literal('DISASSEMBLED'),
            v.literal('MAINTENANCE_STARTED'),
            v.literal('MAINTENANCE_STEP_STARTED'),
            v.literal('MAINTENANCE_STEP_CANCELLED'),
            v.literal('MAINTENANCE_STEP_FINISHED'),
            v.literal('MAINTENANCE_CANCELLED'),
            v.literal('MAINTENANCE_FINISHED'),
            v.literal('PRODUCTION_STARTED'),
            v.literal('PRODUCTION_CANCELLED'),
            v.literal('PRODUCTION_FINISHED'),
            v.literal('PRODUCTION_STEP_STARTED'),
            v.literal('PRODUCTION_STEP_CANCELLED'),
            v.literal('PRODUCTION_STEP_FINISHED'),
            v.literal('QUALITY_CHECK_PERFORMED'),
          ]),
        ),
        qualifier: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/history/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', HistoryItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n/:organizationId',
    sValidator('param', v.object({ id4n: v.string(), organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        includePrivate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    sValidator(
      'param',
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    sValidator(
      'param',
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('json', HistoryItemUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/history/:id4n/:organizationId/:sequenceId/visibility',
    sValidator(
      'param',
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('json', VisibilitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/id4ns/:id4n/alias', sValidator('param', v.object({ id4n: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    sValidator(
      'param',
      v.object({
        id4n: v.string(),
        aliasType: v.picklist([
          'gtin',
          'article',
          'mapp',
          'item',
          'rfid',
          'tracking',
          'eclass',
          'unspsc',
          'product',
          'material',
          'reference',
        ]),
      }),
    ),
    sValidator('json', GuidAliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    sValidator(
      'param',
      v.object({
        id4n: v.string(),
        aliasType: v.picklist([
          'gtin',
          'article',
          'mapp',
          'item',
          'rfid',
          'tracking',
          'eclass',
          'unspsc',
          'product',
          'material',
          'reference',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/collections',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          organizationId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/properties',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/id4ns/:id4n/properties',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('query', v.object({ organizationId: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/id4ns/:id4n/properties',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('query', v.object({ organizationId: v.string() })),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/import/gs1', sValidator('json', ImportGS1CodesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/microstorage/:id4n/:organization',
    sValidator('param', v.object({ organization: v.string(), id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/microstorage/:id4n/:organization',
    sValidator('param', v.object({ organization: v.string(), id4n: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'content-type': v.string(),
          'content-length': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/multiple/id4ns/properties',
    sValidator(
      'query',
      v.object({
        id4ns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        organizationId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/organizations', sValidator('json', OrganizationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OrganizationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/billing',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/billing',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OrganizationAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/addresses/billing',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/default',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/default',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OrganizationAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/collections',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
          label: v.string(),
          labelPrefix: v.string(),
          property: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/logo',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('An image containing the new logo.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/logo',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/messaging',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/organizations/:organizationId/messaging',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', QueueUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/messaging/enqueueCustomMessage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', SendCustomMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/partner',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/partner',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', AddPartnerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/partner',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', RemovePartnerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/privileges',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/users/invite',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OrganizationUserInvitationListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    sValidator('param', v.object({ organizationId: v.string(), username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    sValidator('param', v.object({ organizationId: v.string(), username: v.string() })),
    sValidator('json', ChangeRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    sValidator('param', v.object({ organizationId: v.string(), username: v.string() })),
    sValidator('json', ChangeRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          organizationId: v.string(),
          owner: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName/metadata',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/history/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/image/:imageID',
    sValidator('param', v.object({ imageID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/routes/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.optional(v.string(), 'web'),
        interpolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles',
    sValidator(
      'query',
      v.partial(
        v.object({
          privilege: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('query', v.partial(v.object({ organizationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/routingfiles/:id4n',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', RoutingFileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/route/:type',
    sValidator('param', v.object({ id4n: v.string(), type: v.string() })),
    sValidator(
      'query',
      v.object({
        privateRoutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        publicRoutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        interpolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/routes/:type',
    sValidator('param', v.object({ id4n: v.string(), type: v.string() })),
    sValidator(
      'query',
      v.object({
        organizationId: v.optional(v.string()),
        interpolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/guids',
    sValidator(
      'query',
      v.object({
        alias: v.string(),
        aliasType: v.picklist([
          'gtin',
          'article',
          'mapp',
          'item',
          'rfid',
          'tracking',
          'eclass',
          'unspsc',
          'product',
          'material',
          'reference',
        ]),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/search/guids/aliases/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/transfers/:id4n/receiveInfo',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', TransferReceiveInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/transfers/:id4n/sendInfo',
    sValidator('param', v.object({ id4n: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/transfers/:id4n/sendInfo',
    sValidator('param', v.object({ id4n: v.string() })),
    sValidator('json', TransferSendInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/organizations',
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          usernamePrefix: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
