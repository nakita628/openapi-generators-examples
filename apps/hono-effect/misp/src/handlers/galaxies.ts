import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AttributeIdSchema,
  EventIdSchema,
  GalaxyIdSchema,
  GalaxyValueSearchFilterSchema,
  ImportGalaxyClusterItemSchema,
  TagCollectionIdSchema,
  DistributionLevelIdSchema,
  UUIDSchema,
} from '../components'

export const galaxiesHandler = new Hono()
  .get('/galaxies', (c) => { throw new Error('Not implemented') })
  .post(
    '/galaxies',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(GalaxyValueSearchFilterSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxies/view/:galaxyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/update', (c) => { throw new Error('Not implemented') })
  .delete(
    '/galaxies/delete/:galaxyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/import',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ImportGalaxyClusterItemSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/export/:galaxyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Galaxy: Schema.optionalKey(
            Schema.Struct({
              default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              custom: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              distribution: Schema.optionalKey(
                Schema.Union([
                  DistributionLevelIdSchema,
                  Schema.Array(DistributionLevelIdSchema),
                ]).annotate({
                  description:
                    'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                }),
              ),
              format: Schema.optionalKey(
                Schema.Literals(['default', 'misp-galaxy']).annotate({
                  description:
                    'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/attachCluster/:attachTargetId/:attachTargetType/local::local',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachTargetId: Schema.Union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
          attachTargetType: Schema.Literals(['event', 'attribute', 'tag_collection']),
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Galaxy: Schema.optionalKey(
            Schema.Struct({
              target_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Target galaxy cluster to attach.',
                  jsonSchemaExamples: [1235],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
