import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchDeleteGeofenceResponseSchema,
  BatchEvaluateGeofencesResponseSchema,
  BatchPutGeofenceRequestEntrySchema,
  BatchPutGeofenceResponseSchema,
  CircleSchema,
  CreateGeofenceCollectionResponseSchema,
  DeleteGeofenceCollectionResponseSchema,
  DescribeGeofenceCollectionResponseSchema,
  DevicePositionUpdateSchema,
  GetGeofenceResponseSchema,
  IdSchema,
  LinearRingsSchema,
  ListGeofenceCollectionsResponseSchema,
  ListGeofencesResponseSchema,
  PutGeofenceResponseSchema,
  TagValueSchema,
  UpdateGeofenceCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const geofencingRouter = t.router({
  postGeofencingV0CollectionsCollectionNameDeleteGeofences: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        GeofenceIds: type(type(IdSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The batch of geofences to be deleted.'),
      }),
    )
    .output(BatchDeleteGeofenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNamePositions: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        DevicePositionUpdates: type(type(DevicePositionUpdateSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'Contains device details for each device to be evaluated against the given geofence collection.',
          ),
      }),
    )
    .output(BatchEvaluateGeofencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNamePutGeofences: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Entries: type(type(BatchPutGeofenceRequestEntrySchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The batch of geofences to be stored in a geofence collection.'),
      }),
    )
    .output(BatchPutGeofenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0Collections: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>A custom name for the geofence collection.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique geofence collection name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleGeofenceCollection</code>.</p> </li> </ul>',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('An optional description for the geofence collection.'),
        'KmsKeyId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'A key identifier for an <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html">Amazon Web Services KMS customer managed key</a>. Enter a key ID, key ARN, alias name, or alias ARN. ',
          ),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'PricingPlanDataSource?': type('string').describe('This parameter is no longer used.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>Applies one or more tags to the geofence collection. A tag is a key-value pair helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreateGeofenceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeGeofenceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DeleteGeofenceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGeofencingV0CollectionsCollectionName: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Updates the description for the geofence collection.'),
        'PricingPlan?': type(
          "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
        ).describe(
          'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
        ),
        'PricingPlanDataSource?': type('string').describe('This parameter is no longer used.'),
      }),
    )
    .output(UpdateGeofenceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        GeofenceId: type('string')
          .and(/^[-._\p{L}\p{N}]+$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(GetGeofenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencingV0CollectionsCollectionNameGeofencesGeofenceId: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        GeofenceId: type('string')
          .and(/^[-._\p{L}\p{N}]+$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Geometry: type({
          'Circle?': type(CircleSchema).and(
            type('unknown').describe(
              'A circle on the earth, as defined by a center point and a radius.',
            ),
          ),
          'Polygon?': type(LinearRingsSchema).and(
            type('unknown').describe(
              '<p>A polygon is a list of linear rings which are each made up of a list of vertices.</p> <p>Each vertex is a 2-dimensional point of the form: <code>[longitude, latitude]</code>. This is represented as an array of doubles of length 2 (so <code>[double, double]</code>).</p> <p>An array of 4 or more vertices, where the first and last vertex are the same (to form a closed boundary), is called a linear ring. The linear ring vertices must be listed in counter-clockwise order around the ring’s interior. The linear ring is represented as an array of vertices, or an array of arrays of doubles (<code>[[double, double], ...]</code>).</p> <p>A geofence consists of a single linear ring. To allow for future expansion, the Polygon parameter takes an array of linear rings, which is represented as an array of arrays of arrays of doubles (<code>[[[double, double], ...], ...]</code>).</p> <p>A linear ring for use in geofences can consist of between 4 and 1,000 vertices.</p>',
            ),
          ),
        }).describe(
          "<p>Contains the geofence geometry details.</p> <p>A geofence geometry is made up of either a polygon or a circle. Can be either a polygon or a circle. Including both will return a validation error.</p> <note> <p>Amazon Location doesn't currently support polygons with holes, multipolygons, polygons that are wound clockwise, or that cross the antimeridian. </p> </note>",
        ),
      }),
    )
    .output(PutGeofenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0ListCollections: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListGeofenceCollectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencingV0CollectionsCollectionNameListGeofences: t.procedure
    .input(
      type({
        CollectionName: type('string')
          .and(/^[-._\w]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListGeofencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
