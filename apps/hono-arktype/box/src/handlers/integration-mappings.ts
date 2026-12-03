import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'partner_item_type?': "'channel'",
        'partner_item_id?': 'string',
        'box_item_id?': 'string',
        'box_item_type?': "'folder'",
        'is_manually_created?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    sValidator('param', type({ integration_mapping_id: 'string' })),
    sValidator(
      'json',
      type({
        'box_item?': IntegrationMappingBoxItemSlackSchema,
        'options?': IntegrationMappingSlackOptionsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    sValidator('param', type({ integration_mapping_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integration_mappings/teams',
    sValidator(
      'query',
      type({
        'partner_item_type?': "'channel' | 'team'",
        'partner_item_id?': 'string',
        'box_item_id?': 'string',
        'box_item_type?': "'folder'",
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
    sValidator('param', type({ integration_mapping_id: 'string' })),
    sValidator(
      'json',
      type({
        'box_item?': type(FolderReferenceSchema).and(
          type('unknown').describe(
            'The Box folder, to which the object from the partner app domain is mapped.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    sValidator('param', type({ integration_mapping_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
