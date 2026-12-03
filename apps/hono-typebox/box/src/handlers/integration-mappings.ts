import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partner_item_type: Type.Optional(Type.Literal('channel')),
        partner_item_id: Type.Optional(Type.String()),
        box_item_id: Type.Optional(Type.String()),
        box_item_type: Type.Optional(Type.Literal('folder')),
        is_manually_created: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/slack',
    tbValidator('json', IntegrationMappingSlackCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/slack/:integration_mapping_id',
    tbValidator('param', Type.Object({ integration_mapping_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        box_item: Type.Optional(IntegrationMappingBoxItemSlackSchema),
        options: Type.Optional(IntegrationMappingSlackOptionsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    tbValidator('param', Type.Object({ integration_mapping_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integration_mappings/teams',
    tbValidator(
      'query',
      Type.Object({
        partner_item_type: Type.Optional(
          Type.Union([Type.Literal('channel'), Type.Literal('team')]),
        ),
        partner_item_id: Type.Optional(Type.String()),
        box_item_id: Type.Optional(Type.String()),
        box_item_type: Type.Optional(Type.Literal('folder')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/teams',
    tbValidator('json', IntegrationMappingTeamsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/teams/:integration_mapping_id',
    tbValidator('param', Type.Object({ integration_mapping_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        box_item: Type.Optional(
          Type.Intersect([
            FolderReferenceSchema,
            Type.Any({
              description:
                'The Box folder, to which the object from the partner app domain is mapped.',
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    tbValidator('param', Type.Object({ integration_mapping_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
