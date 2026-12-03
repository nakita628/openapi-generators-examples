import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IdSchema, DevicePositionUpdateSchema, TagValueSchema } from '../components'

export const trackingHandler = new Hono()
  .post(
    '/tracking/v0/trackers/:TrackerName/consumers',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ConsumerArn: z
          .string()
          .regex(
            /^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/,
          )
          .min(0)
          .max(1600)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the geofence collection to be associated to tracker resource. Used when you need to specify a resource across all Amazon Web Services.</p> <ul> <li> <p>Format example: <code>arn:aws:geo:region:account-id:geofence-collection/ExampleGeofenceCollectionConsumer</code> </p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/delete-positions',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DeviceIds: z
          .array(IdSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>Devices whose position history you want to delete.</p> <ul> <li> <p>For example, for two devices: <code>“DeviceIds” : [DeviceId1,DeviceId2]</code> </p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/get-positions',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DeviceIds: z
          .array(IdSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>Devices whose position you want to retrieve.</p> <ul> <li> <p>For example, for two devices: <code>device-ids=DeviceId1&amp;device-ids=DeviceId2</code> </p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/positions',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Updates: z
          .array(DevicePositionUpdateSchema)
          .min(1)
          .max(10)
          .meta({ description: 'Contains the position update details for each device.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'An optional description for the tracker resource.' })
          .exactOptional(),
        KmsKeyId: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN.',
          })
          .exactOptional(),
        PositionFiltering: z
          .enum(['TimeBased', 'DistanceBased', 'AccuracyBased'])
          .meta({
            description:
              '<p>Specifies the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this area are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This can reduce the effects of GPS noise when displaying device trajectories on a map, and can help control your costs by reducing the number of geofence evaluations. </p> </li> </ul> <p>This field is optional. If not specified, the default value is <code>TimeBased</code>.</p>',
          })
          .exactOptional(),
        PricingPlan: z
          .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
          .meta({
            description:
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
          })
          .exactOptional(),
        PricingPlanDataSource: z
          .string()
          .meta({ description: 'This parameter is no longer used.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Applies one or more tags to the tracker resource. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          })
          .exactOptional(),
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The name for the tracker resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A-Z, a-z, 0-9) , hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique tracker resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleTracker</code>.</p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking/v0/trackers/:TrackerName',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking/v0/trackers/:TrackerName',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking/v0/trackers/:TrackerName',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'Updates the description for the tracker resource.' })
          .exactOptional(),
        PositionFiltering: z
          .enum(['TimeBased', 'DistanceBased', 'AccuracyBased'])
          .meta({
            description:
              '<p>Updates the position filtering for the tracker resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>TimeBased</code> - Location updates are evaluated against linked geofence collections, but not every location update is stored. If your update frequency is more often than 30 seconds, only one update per 30 seconds is stored for each unique device ID. </p> </li> <li> <p> <code>DistanceBased</code> - If the device has moved less than 30 m (98.4 ft), location updates are ignored. Location updates within this distance are neither evaluated against linked geofence collections, nor stored. This helps control costs by reducing the number of geofence evaluations and historical device positions to paginate through. Distance-based filtering can also reduce the effects of GPS noise when displaying device trajectories on a map. </p> </li> <li> <p> <code>AccuracyBased</code> - If the device has moved less than the measured accuracy, location updates are ignored. For example, if two consecutive updates from a device have a horizontal accuracy of 5 m and 10 m, the second update is ignored if the device has moved less than 15 m. Ignored location updates are neither evaluated against linked geofence collections, nor stored. This helps educe the effects of GPS noise when displaying device trajectories on a map, and can help control costs by reducing the number of geofence evaluations. </p> </li> </ul>',
          })
          .exactOptional(),
        PricingPlan: z
          .enum(['RequestBasedUsage', 'MobileAssetTracking', 'MobileAssetManagement'])
          .meta({
            description:
              'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
          })
          .exactOptional(),
        PricingPlanDataSource: z
          .string()
          .meta({ description: 'This parameter is no longer used.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking/v0/trackers/:TrackerName/consumers/:ConsumerArn',
    sValidator(
      'param',
      z.object({
        ConsumerArn: z
          .string()
          .regex(
            /^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^\/].*)?$/,
          )
          .min(0)
          .max(1600),
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking/v0/trackers/:TrackerName/devices/:DeviceId/positions/latest',
    sValidator(
      'param',
      z.object({
        DeviceId: z
          .string()
          .regex(/^[-._\p{L}\p{N}]+$/u)
          .min(1)
          .max(100),
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/devices/:DeviceId/list-positions',
    sValidator(
      'param',
      z.object({
        DeviceId: z
          .string()
          .regex(/^[-._\p{L}\p{N}]+$/u)
          .min(1)
          .max(100),
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        EndTimeExclusive: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>Specify the end time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>EndTimeExclusive</code> must be after the time for <code>StartTimeInclusive</code>.</p> </li> </ul>',
          })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>An optional limit for the number of device positions returned in a single call.</p> <p>Default value: <code>100</code> </p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
          })
          .exactOptional(),
        StartTimeInclusive: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>Specify the start time for the position history in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. By default, the value will be 24 hours prior to the time that the request is made.</p> <p>Requirement:</p> <ul> <li> <p>The time specified for <code>StartTimeInclusive</code> must be before <code>EndTimeExclusive</code>.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/list-positions',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>An optional limit for the number of entries returned in a single call.</p> <p>Default value: <code>100</code> </p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page.</p> <p>Default value: <code>null</code> </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/trackers/:TrackerName/list-consumers',
    sValidator(
      'param',
      z.object({
        TrackerName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking/v0/list-trackers',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        MaxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
