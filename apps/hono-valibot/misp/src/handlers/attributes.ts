import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', AttributeNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/edit/:attributeId',
    sValidator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    sValidator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/delete/:attributeId',
    sValidator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/restore/:attributeId',
    sValidator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    sValidator(
      'param',
      v.object({
        attributeId: v.string(),
        tagId: v.string(),
        local: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          attribute: v.pipe(
            v.string(),
            v.description('Attribute ID when path param id is not set'),
            v.metadata({ examples: ['12'] }),
          ),
          attribute_ids: v.pipe(
            v.string(),
            v.description("JSON encoded array of attribute IDs when id is 'selected'"),
            v.metadata({ examples: ['["1","2"]'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
            ),
            v.metadata({ examples: ['["tag","1","collection_1"]'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    sValidator(
      'param',
      v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/attributes/view/:attributeId',
    sValidator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    sValidator(
      'param',
      v.object({ base64Value: v.pipe(v.string(), v.metadata({ examples: ['MTkyLjE2OC4xLjE='] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    sValidator(
      'param',
      v.object({
        context: v.optional(v.picklist(['type', 'category']), 'type'),
        percentage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes/describeTypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/enrich/:attributeId',
    sValidator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    sValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
