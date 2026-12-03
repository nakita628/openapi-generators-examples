import { t, type UnwrapSchema } from 'elysia'
import {
  AssetModelCompositeModelSchema,
  AssetModelCompositeModelDefinitionSchema,
  AssetModelHierarchySchema,
  AssetModelHierarchyDefinitionSchema,
  AssetModelPropertySchema,
  AssetModelPropertyDefinitionSchema,
  TagValueSchema,
} from '../../components/schemas'

export const AssetModelsModel = {
  ListAssetModelsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListAssetModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssetModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssetModelBody: t.Object({
    assetModelName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'A unique, friendly name for the asset model.',
    }),
    assetModelDescription: t.Optional(
      t.String({
        pattern: '[^\\u0000-\\u001F\\u007F]+',
        minLength: 1,
        maxLength: 2048,
        description: 'A description for the asset model.',
      }),
    ),
    assetModelProperties: t.Optional(
      t.Array(AssetModelPropertyDefinitionSchema, {
        description:
          '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      }),
    ),
    assetModelHierarchies: t.Optional(
      t.Array(AssetModelHierarchyDefinitionSchema, {
        description:
          '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      }),
    ),
    assetModelCompositeModels: t.Optional(
      t.Array(AssetModelCompositeModelDefinitionSchema, {
        description:
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ),
  }),
  DescribeAssetModelParams: t.Object({
    assetModelId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DescribeAssetModelQuery: t.Object({ excludeProperties: t.Optional(t.Boolean()) }),
  DescribeAssetModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssetModelParams: t.Object({
    assetModelId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAssetModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssetModelBody: t.Object({
    assetModelName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'A unique, friendly name for the asset model.',
    }),
    assetModelDescription: t.Optional(
      t.String({
        pattern: '[^\\u0000-\\u001F\\u007F]+',
        minLength: 1,
        maxLength: 2048,
        description: 'A description for the asset model.',
      }),
    ),
    assetModelProperties: t.Optional(
      t.Array(AssetModelPropertySchema, {
        description:
          '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      }),
    ),
    assetModelHierarchies: t.Optional(
      t.Array(AssetModelHierarchySchema, {
        description:
          '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
      }),
    ),
    assetModelCompositeModels: t.Optional(
      t.Array(AssetModelCompositeModelSchema, {
        description:
          'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
  }),
  DeleteAssetModelParams: t.Object({
    assetModelId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteAssetModelQuery: t.Object({
    clientToken: t.Optional(t.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 })),
  }),
  DeleteAssetModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAssetModelPropertiesParams: t.Object({
    assetModelId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  ListAssetModelPropertiesQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    filter: t.Optional(t.UnionEnum(['ALL', 'BASE'], { default: undefined })),
  }),
  ListAssetModelPropertiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AssetModelsModel = {
  [k in keyof typeof AssetModelsModel]: UnwrapSchema<(typeof AssetModelsModel)[k]>
}
