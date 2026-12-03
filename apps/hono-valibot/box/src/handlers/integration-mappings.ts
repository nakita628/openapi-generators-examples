import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
} from '../components'

export const integrationMappingsHandler = new Hono()
  .get(
    '/integration_mappings/slack',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          partner_item_type: v.literal('channel'),
          partner_item_id: v.string(),
          box_item_id: v.string(),
          box_item_type: v.literal('folder'),
          is_manually_created: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/slack',
    sValidator('json', IntegrationMappingSlackCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/slack/:integration_mapping_id',
    sValidator('param', v.object({ integration_mapping_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          box_item: IntegrationMappingBoxItemSlackSchema,
          options: IntegrationMappingSlackOptionsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    sValidator('param', v.object({ integration_mapping_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integration_mappings/teams',
    sValidator(
      'query',
      v.partial(
        v.object({
          partner_item_type: v.picklist(['channel', 'team']),
          partner_item_id: v.string(),
          box_item_id: v.string(),
          box_item_type: v.literal('folder'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/teams',
    sValidator('json', IntegrationMappingTeamsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/teams/:integration_mapping_id',
    sValidator('param', v.object({ integration_mapping_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          box_item: v.intersect([
            FolderReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Box folder, to which the object from the partner app domain is mapped.',
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    sValidator('param', v.object({ integration_mapping_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
