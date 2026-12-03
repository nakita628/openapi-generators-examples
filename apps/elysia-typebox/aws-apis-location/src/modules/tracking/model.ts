import { t, type UnwrapSchema } from 'elysia'
import { DevicePositionUpdateSchema, IdSchema, TagValueSchema } from '../../components/schemas'

export const TrackingModel = {
  AssociateTrackerConsumerParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  AssociateTrackerConsumerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateTrackerConsumerBody: t.Object({
    ConsumerArn: t.String({
      pattern: '^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$',
      minLength: 0,
      maxLength: 1600,
      description:
        '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
    }),
  }),
  BatchDeleteDevicePositionHistoryParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  BatchDeleteDevicePositionHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteDevicePositionHistoryBody: t.Object({
    DeviceIds: t.Array(IdSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
    }),
  }),
  BatchGetDevicePositionParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1 }),
  }),
  BatchGetDevicePositionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetDevicePositionBody: t.Object({
    DeviceIds: t.Array(IdSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
    }),
  }),
  BatchUpdateDevicePositionParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  BatchUpdateDevicePositionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateDevicePositionBody: t.Object({
    Updates: t.Array(DevicePositionUpdateSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'Contains the position update details for each device.',
    }),
  }),
  CreateTrackerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTrackerBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'An optional description for the tracker resource.',
      }),
    ),
    KmsKeyId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description:
          'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
      }),
    ),
    PositionFiltering: t.Optional(
      t.UnionEnum(['TimeBased', 'DistanceBased', 'AccuracyBased'], {
        description:
          '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
        default: undefined,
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
          '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
    ),
    TrackerName: t.String({
      pattern: '^[-._\\w]+$',
      minLength: 1,
      maxLength: 100,
      description:
        '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
    }),
  }),
  DescribeTrackerParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DescribeTrackerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteTrackerParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteTrackerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTrackerParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  UpdateTrackerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTrackerBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Updates the description for the tracker resource.',
      }),
    ),
    PositionFiltering: t.Optional(
      t.UnionEnum(['TimeBased', 'DistanceBased', 'AccuracyBased'], {
        description:
          '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
        default: undefined,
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
  DisassociateTrackerConsumerParams: t.Object({
    ConsumerArn: t.String({
      pattern: '^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$',
      minLength: 0,
      maxLength: 1600,
    }),
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DisassociateTrackerConsumerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDevicePositionParams: t.Object({
    DeviceId: t.String({ pattern: '^[-._\\p{L}\\p{N}]+$', minLength: 1, maxLength: 100 }),
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  GetDevicePositionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDevicePositionHistoryParams: t.Object({
    DeviceId: t.String({ pattern: '^[-._\\p{L}\\p{N}]+$', minLength: 1, maxLength: 100 }),
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  GetDevicePositionHistoryQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetDevicePositionHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDevicePositionHistoryBody: t.Object({
    EndTimeExclusive: t.Optional(
      t.Date({
        description:
          '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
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
    StartTimeInclusive: t.Optional(
      t.Date({
        description:
          '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
      }),
    ),
  }),
  ListDevicePositionsParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  ListDevicePositionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDevicePositionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDevicePositionsBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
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
  ListTrackerConsumersParams: t.Object({
    TrackerName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  ListTrackerConsumersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTrackerConsumersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTrackerConsumersBody: t.Object({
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
  ListTrackersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTrackersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTrackersBody: t.Object({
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
} as const

export type TrackingModel = {
  [k in keyof typeof TrackingModel]: UnwrapSchema<(typeof TrackingModel)[k]>
}
