import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', AttributeNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/edit/:attributeId',
    sValidator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    sValidator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/delete/:attributeId',
    sValidator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/restore/:attributeId',
    sValidator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    sValidator(
      'param',
      z.object({
        attributeId: z.string(),
        tagId: z.string(),
        local: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0),
      }),
    ),
    sValidator(
      'json',
      z.object({
        attribute: z
          .string()
          .meta({ description: 'Attribute ID when path param id is not set', examples: ['12'] })
          .exactOptional(),
        attribute_ids: z
          .string()
          .meta({
            description: "JSON encoded array of attribute IDs when id is 'selected'",
            examples: ['["1","2"]'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
            examples: ['["tag","1","collection_1"]'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    sValidator(
      'param',
      z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/attributes/view/:attributeId',
    sValidator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    sValidator(
      'param',
      z.object({ base64Value: z.string().meta({ examples: ['MTkyLjE2OC4xLjE='] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    sValidator(
      'param',
      z.object({
        context: z.enum(['type', 'category']).default('type'),
        percentage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes/describeTypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/enrich/:attributeId',
    sValidator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    sValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
