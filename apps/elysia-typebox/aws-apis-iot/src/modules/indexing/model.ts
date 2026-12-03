import { t, type UnwrapSchema } from 'elysia'
import {
  DeviceDefenderIndexingModeSchema,
  FieldsSchema,
  IndexingFilterSchema,
  NamedShadowIndexingModeSchema,
  ThingConnectivityIndexingModeSchema,
  ThingGroupIndexingModeSchema,
  ThingIndexingModeSchema,
} from '../../components/schemas'

export const IndexingModel = {
  GetIndexingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIndexingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIndexingConfigurationBody: t.Object({
    thingIndexingConfiguration: t.Optional(
      t.Object(
        {
          thingIndexingMode: t.Optional(t.Intersect([ThingIndexingModeSchema, t.Unknown()])),
          thingConnectivityIndexingMode: t.Optional(
            t.Intersect([ThingConnectivityIndexingModeSchema, t.Unknown()]),
          ),
          deviceDefenderIndexingMode: t.Optional(
            t.Intersect([DeviceDefenderIndexingModeSchema, t.Unknown()]),
          ),
          namedShadowIndexingMode: t.Optional(
            t.Intersect([NamedShadowIndexingModeSchema, t.Unknown()]),
          ),
          managedFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
          customFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
          filter: t.Optional(t.Intersect([IndexingFilterSchema, t.Unknown()])),
        },
        {
          description:
            'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
        },
      ),
    ),
    thingGroupIndexingConfiguration: t.Optional(
      t.Object(
        {
          thingGroupIndexingMode: t.Optional(
            t.Intersect([ThingGroupIndexingModeSchema, t.Unknown()]),
          ),
          managedFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
          customFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
        },
        { description: 'Thing group indexing configuration.' },
      ),
    ),
  }),
} as const

export type IndexingModel = {
  [k in keyof typeof IndexingModel]: UnwrapSchema<(typeof IndexingModel)[k]>
}
