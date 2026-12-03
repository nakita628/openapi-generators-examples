import { t, type UnwrapSchema } from 'elysia'
import {
  BatchPutGeofenceRequestEntrySchema,
  CircleSchema,
  DevicePositionUpdateSchema,
  IdSchema,
  LinearRingsSchema,
  TagValueSchema,
} from '../../components/schemas'

export const GeofencingModel = {
  BatchDeleteGeofenceParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  BatchDeleteGeofenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteGeofenceBody: t.Object({
    GeofenceIds: t.Array(IdSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The batch of geofences to be deleted.',
    }),
  }),
  BatchEvaluateGeofencesParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  BatchEvaluateGeofencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchEvaluateGeofencesBody: t.Object({
    DevicePositionUpdates: t.Array(DevicePositionUpdateSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'Contains device details for each device to be evaluated against the given geofence collection.',
    }),
  }),
  BatchPutGeofenceParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  BatchPutGeofenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchPutGeofenceBody: t.Object({
    Entries: t.Array(BatchPutGeofenceRequestEntrySchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The batch of geofences to be stored in a geofence collection.',
    }),
  }),
  CreateGeofenceCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGeofenceCollectionBody: t.Object({
    CollectionName: t.String({
      pattern: '^[-._\\w]+$',
      minLength: 1,
      maxLength: 100,
      description:
        '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
    }),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'An optional description for the geofence collection.',
      }),
    ),
    KmsKeyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description:
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
      }),
    ),
    PricingPlan: t.Optional(
      t.UnionEnum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'], {
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        default: undefined,
      }),
    ),
    PricingPlanDataSource: t.Optional(
      t.String({ description: 'This parameter is no longer used.' }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
    ),
  }),
  DescribeGeofenceCollectionParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DescribeGeofenceCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteGeofenceCollectionParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteGeofenceCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGeofenceCollectionParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  UpdateGeofenceCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGeofenceCollectionBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Updates the description for the geofence collection.',
      }),
    ),
    PricingPlan: t.Optional(
      t.UnionEnum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'], {
        description:
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        default: undefined,
      }),
    ),
    PricingPlanDataSource: t.Optional(
      t.String({ description: 'This parameter is no longer used.' }),
    ),
  }),
  GetGeofenceParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
    GeofenceId: t.String({ pattern: '^[-._\\p{L}\\p{N}]+$', minLength: 1, maxLength: 100 }),
  }),
  GetGeofenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutGeofenceParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
    GeofenceId: t.String({ pattern: '^[-._\\p{L}\\p{N}]+$', minLength: 1, maxLength: 100 }),
  }),
  PutGeofenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutGeofenceBody: t.Object({
    Geometry: t.Object(
      {
        Circle: t.Optional(t.Intersect([CircleSchema, t.Unknown()])),
        Polygon: t.Optional(t.Intersect([LinearRingsSchema, t.Unknown()])),
      },
      {
        description:
          "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
      },
    ),
  }),
  ListGeofenceCollectionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListGeofenceCollectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGeofenceCollectionsBody: t.Object({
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
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      }),
    ),
  }),
  ListGeofencesParams: t.Object({
    CollectionName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  ListGeofencesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListGeofencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGeofencesBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      }),
    ),
  }),
} as const

export type GeofencingModel = {
  [k in keyof typeof GeofencingModel]: UnwrapSchema<(typeof GeofencingModel)[k]>
}
