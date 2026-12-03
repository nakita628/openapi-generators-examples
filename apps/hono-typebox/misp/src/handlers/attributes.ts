import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/attributes/restSearch', tbValidator('json', AttributeRestSearchFilterSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/add/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    tbValidator('json', AttributeNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/edit/:attributeId',
    tbValidator('param', Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]) })),
    tbValidator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/delete/:attributeId',
    tbValidator('param', Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/restore/:attributeId',
    tbValidator('param', Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    tbValidator(
      'param',
      Type.Object({
        attributeId: Type.String(),
        tagId: Type.String(),
        local: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attribute: Type.Optional(
          Type.String({
            description: 'Attribute ID when path param id is not set',
            examples: ['12'],
          }),
        ),
        attribute_ids: Type.Optional(
          Type.String({
            description: "JSON encoded array of attribute IDs when id is 'selected'",
            examples: ['["1","2"]'],
          }),
        ),
        tag: Type.Optional(
          Type.String({
            description:
              "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
            examples: ['["tag","1","collection_1"]'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    tbValidator(
      'param',
      Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes', (c) => { throw new Error('Not implemented') })
  .get(
    '/attributes/view/:attributeId',
    tbValidator('param', Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    tbValidator(
      'param',
      Type.Object({ base64Value: Type.String({ examples: ['MTkyLjE2OC4xLjE='] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    tbValidator(
      'param',
      Type.Object({
        context: Type.Optional(
          Type.Union([Type.Literal('type'), Type.Literal('category')], { default: 'type' }),
        ),
        percentage: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/attributes/describeTypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/attributes/enrich/:attributeId',
    tbValidator('param', Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]) })),
    tbValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
