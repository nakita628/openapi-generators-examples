import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        partner_item_type: z.literal('channel').exactOptional(),
        partner_item_id: z.string().exactOptional(),
        box_item_id: z.string().exactOptional(),
        box_item_type: z.literal('folder').exactOptional(),
        is_manually_created: z.stringbool().exactOptional(),
      }),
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
    sValidator('param', z.object({ integration_mapping_id: z.string() })),
    sValidator(
      'json',
      z.object({
        box_item: IntegrationMappingBoxItemSlackSchema.exactOptional(),
        options: IntegrationMappingSlackOptionsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    sValidator('param', z.object({ integration_mapping_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integration_mappings/teams',
    sValidator(
      'query',
      z.object({
        partner_item_type: z.enum(['channel', 'team']).exactOptional(),
        partner_item_id: z.string().exactOptional(),
        box_item_id: z.string().exactOptional(),
        box_item_type: z.literal('folder').exactOptional(),
      }),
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
    sValidator('param', z.object({ integration_mapping_id: z.string() })),
    sValidator(
      'json',
      z.object({
        box_item: z
          .intersection(
            FolderReferenceSchema,
            z
              .any()
              .meta({
                description:
                  'The Box folder, to which the object from the partner app domain is mapped.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    sValidator('param', z.object({ integration_mapping_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
