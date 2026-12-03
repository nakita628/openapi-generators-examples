import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IdSchema,
  DevicePositionUpdateSchema,
  BatchPutGeofenceRequestEntrySchema,
  TagValueSchema,
  CircleSchema,
  LinearRingsSchema,
} from '../components'

export const geofencingHandler = new Hono()
  .post(
    '/geofencing/v0/collections/:CollectionName/delete-geofences',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
        GeofenceIds: z
          .array(IdSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The batch of geofences to be deleted.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofencing/v0/collections/:CollectionName/positions',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
        DevicePositionUpdates: z
          .array(DevicePositionUpdateSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'Contains device details for each device to be evaluated against the given geofence collection.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofencing/v0/collections/:CollectionName/put-geofences',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
        Entries: z
          .array(BatchPutGeofenceRequestEntrySchema)
          .min(1)
          .max(10)
          .meta({ description: 'The batch of geofences to be stored in a geofence collection.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofencing/v0/collections',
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
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
          }),
        Description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'An optional description for the geofence collection.' })
          .exactOptional(),
        KmsKeyId: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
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
              '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofencing/v0/collections/:CollectionName',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
    '/geofencing/v0/collections/:CollectionName',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
    '/geofencing/v0/collections/:CollectionName',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
          .meta({ description: 'Updates the description for the geofence collection.' })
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
  .get(
    '/geofencing/v0/collections/:CollectionName/geofences/:GeofenceId',
    sValidator(
      'param',
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        GeofenceId: z
          .string()
          .regex(/^[-._\p{L}\p{N}]+$/u)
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
  .put(
    '/geofencing/v0/collections/:CollectionName/geofences/:GeofenceId',
    sValidator(
      'param',
      z.object({
        CollectionName: z
          .string()
          .regex(/^[-._\w]+$/)
          .min(1)
          .max(100),
        GeofenceId: z
          .string()
          .regex(/^[-._\p{L}\p{N}]+$/u)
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
        Geometry: z
          .object({
            Circle: z
              .intersection(
                CircleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A circle on the earth, as defined by a center point and a radius.',
                  }),
              )
              .exactOptional(),
            Polygon: z
              .intersection(
                LinearRingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofencing/v0/list-collections',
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
    '/geofencing/v0/collections/:CollectionName/list-geofences',
    sValidator(
      'param',
      z.object({
        CollectionName: z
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
              '<p>An optional limit for the number of geofences returned in a single call. </p> <p>Default value: <code>100</code> </p>',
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
