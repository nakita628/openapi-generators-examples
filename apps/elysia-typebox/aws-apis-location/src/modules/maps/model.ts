import { t, type UnwrapSchema } from 'elysia'
import { MapStyleSchema, TagValueSchema } from '../../components/schemas'

export const MapsModel = {
  CreateMapHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMapBody: t.Object({
    Configuration: t.Object(
      { Style: t.Optional(t.Intersect([MapStyleSchema, t.Unknown()])) },
      { description: 'Specifies the map tile style selected from an available provider.' },
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'An optional description for the map resource.',
      }),
    ),
    MapName: t.String({
      pattern: '^[-._\\w]+$',
      minLength: 1,
      maxLength: 100,
      description:
        '<p>The name for the map resource.</p> <p>Requirements:</p> <ul> <li> <p>Must contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique map resource name. </p> </li> <li> <p>No spaces allowed. For example, <code>ExampleMap</code>.</p> </li> </ul>',
    }),
    PricingPlan: t.Optional(
      t.UnionEnum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'], {
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        default: undefined,
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
    ),
  }),
  DescribeMapParams: t.Object({
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DescribeMapHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMapParams: t.Object({
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteMapHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMapParams: t.Object({
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  UpdateMapHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMapBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Updates the description for the map resource.',
      }),
    ),
    PricingPlan: t.Optional(
      t.UnionEnum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'], {
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        default: undefined,
      }),
    ),
  }),
  GetMapGlyphsParams: t.Object({
    FontStack: t.String(),
    FontUnicodeRange: t.String({ pattern: '^[0-9]+-[0-9]+\\.pbf$' }),
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  GetMapGlyphsQuery: t.Object({ key: t.Optional(t.String({ minLength: 0, maxLength: 1000 })) }),
  GetMapGlyphsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMapSpritesParams: t.Object({
    FileName: t.String({ pattern: '^sprites(@2x)?\\.(png|json)$' }),
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  GetMapSpritesQuery: t.Object({ key: t.Optional(t.String({ minLength: 0, maxLength: 1000 })) }),
  GetMapSpritesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMapStyleDescriptorParams: t.Object({
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  GetMapStyleDescriptorQuery: t.Object({
    key: t.Optional(t.String({ minLength: 0, maxLength: 1000 })),
  }),
  GetMapStyleDescriptorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMapTileParams: t.Object({
    MapName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
    X: t.String({ pattern: '\\d+' }),
    Y: t.String({ pattern: '\\d+' }),
    Z: t.String({ pattern: '\\d+' }),
  }),
  GetMapTileQuery: t.Object({ key: t.Optional(t.String({ minLength: 0, maxLength: 1000 })) }),
  GetMapTileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMapsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMapsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMapsBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
      }),
    ),
  }),
} as const

export type MapsModel = { [k in keyof typeof MapsModel]: UnwrapSchema<(typeof MapsModel)[k]> }
