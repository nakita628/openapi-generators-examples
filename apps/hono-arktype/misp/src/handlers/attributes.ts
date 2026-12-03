import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AttributeIdSchema,
  AttributeNoIdSchema,
  AttributeSchema,
  AttributeRestSearchFilterSchema,
  EventIdSchema,
  TagIdSchema,
  EnrichModulesListSchema,
  UUIDSchema,
} from '../components'

export const attributesHandler = new Hono()
  .post('/attributes/restSearch', sValidator('json', AttributeRestSearchFilterSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/add/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    sValidator('json', AttributeNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/edit/:attributeId',
    sValidator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    sValidator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/delete/:attributeId',
    sValidator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/restore/:attributeId',
    sValidator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    sValidator(
      'param',
      type({
        attributeId: 'string',
        tagId: 'string',
        local: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
      }),
    ),
    sValidator(
      'json',
      type({
        'attribute?': type('string').describe('Attribute ID when path param id is not set'),
        'attribute_ids?': type('string').describe(
          "JSON encoded array of attribute IDs when id is 'selected'",
        ),
        'tag?': type('string').describe(
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    sValidator(
      'param',
      type({ attributeId: type(AttributeIdSchema).or(UUIDSchema), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/attributes/view/:attributeId',
    sValidator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    sValidator('param', type({ base64Value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    sValidator(
      'param',
      type({
        context: "'type' | 'category'",
        percentage: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes/describeTypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/enrich/:attributeId',
    sValidator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    sValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
