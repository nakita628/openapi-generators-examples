import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributeIdSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  ExtendedGalaxySchema,
  GalaxyClusterSchema,
  GalaxyIdSchema,
  GalaxyMispFormatSchema,
  GalaxySchema,
  GalaxyValueSearchFilterSchema,
  ImportGalaxyClusterItemSchema,
  IsLocalSchema,
  TagCollectionIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const galaxiesRouter = t.router({
  getGalaxies: t.procedure.output(type(type({ 'Galaxy?': GalaxySchema })).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGalaxies: t.procedure
    .input(type({ 'value?': GalaxyValueSearchFilterSchema }))
    .output(type(type({ 'Galaxy?': GalaxySchema })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGalaxiesViewGalaxyId: t.procedure
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(ExtendedGalaxySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesUpdate: t.procedure
    .output(
      type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxies were successfully updated.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxies were successfully updated.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGalaxiesDeleteGalaxyId: t.procedure
    .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully removed.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully removed.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesImport: t.procedure
    .input(type(ImportGalaxyClusterItemSchema).array())
    .output(
      type({
        'saved?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully imported.',
        ),
        'success?': type('boolean | null').describe(
          'Present and `true` if the galaxy was successfully imported.',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesExportGalaxyId: t.procedure
    .input(
      type({
        galaxyId: type(GalaxyIdSchema).or(UUIDSchema),
        'Galaxy?': type({
          'default?': type('boolean').describe(
            'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'custom?': type('boolean').describe(
            'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'distribution?': type(DistributionLevelIdSchema)
            .or(type(DistributionLevelIdSchema).array())
            .describe(
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
            ),
          'format?': type("'default' | 'misp-galaxy'").describe(
            'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
          ),
          'download?': type('boolean').describe(
            'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
          ),
        }),
      }),
    )
    .output(type(type(GalaxyClusterSchema).array()).or(GalaxyMispFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal: t.procedure
    .input(
      type({
        attachTargetId: type(type(EventIdSchema).or(AttributeIdSchema)).or(TagCollectionIdSchema),
        attachTargetType: "'event' | 'attribute' | 'tag_collection'",
        local: IsLocalSchema,
        'Galaxy?': type({
          'target_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Target galaxy cluster to attach.'),
        }),
      }),
    )
    .output(
      type({
        'saved?': type('boolean').describe(
          'Present and `true` if the galaxy cluster was successfully attached.',
        ),
        'success?': type('string').describe('Status message of the operation.'),
        'check_publish?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
