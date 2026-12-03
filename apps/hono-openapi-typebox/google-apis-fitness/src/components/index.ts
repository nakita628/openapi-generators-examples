import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const MapValueSchema = Type.Object(
  { fpVal: Type.Optional(Type.Number({ description: 'Floating point value.' })) },
  {
    ref: 'MapValue',
    description:
      'Holder object for the value of an entry in a map field of a data point. A map value supports a subset of the formats that the regular Value supports.',
  },
)

export type MapValue = Static<typeof MapValueSchema>

export const ValueMapValEntrySchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(MapValueSchema) },
  { ref: 'ValueMapValEntry' },
)

export type ValueMapValEntry = Static<typeof ValueMapValEntrySchema>

export const ValueSchema = Type.Object(
  {
    fpVal: Type.Optional(
      Type.Number({
        description: 'Floating point value. When this is set, other values must not be set.',
      }),
    ),
    intVal: Type.Optional(
      Type.Integer({
        description: 'Integer value. When this is set, other values must not be set.',
      }),
    ),
    mapVal: Type.Optional(
      Type.Array(ValueMapValEntrySchema, {
        description:
          'Map value. The valid key space and units for the corresponding value of each entry should be documented as part of the data type definition. Keys should be kept small whenever possible. Data streams with large keys and high data frequency may be down sampled.',
      }),
    ),
    stringVal: Type.Optional(
      Type.String({
        description:
          'String value. When this is set, other values must not be set. Strings should be kept small whenever possible. Data streams with large string values and high data frequency may be down sampled.',
      }),
    ),
  },
  {
    ref: 'Value',
    description:
      'Holder object for the value of a single field in a data point. A field value has a particular format and is only ever set to one of an integer or a floating point value.',
  },
)

export type Value = Static<typeof ValueSchema>

export const DataPointSchema = Type.Object(
  {
    computationTimeMillis: Type.Optional(
      Type.String({ description: 'DO NOT USE THIS FIELD. It is ignored, and not stored.' }),
    ),
    dataTypeName: Type.Optional(
      Type.String({
        description: 'The data type defining the format of the values in this data point.',
      }),
    ),
    endTimeNanos: Type.Optional(
      Type.String({
        description:
          'The end time of the interval represented by this data point, in nanoseconds since epoch.',
      }),
    ),
    modifiedTimeMillis: Type.Optional(
      Type.String({
        description:
          'Indicates the last time this data point was modified. Useful only in contexts where we are listing the data changes, rather than representing the current state of the data.',
      }),
    ),
    originDataSourceId: Type.Optional(
      Type.String({
        description:
          'If the data point is contained in a dataset for a derived data source, this field will be populated with the data source stream ID that created the data point originally. WARNING: do not rely on this field for anything other than debugging. The value of this field, if it is set at all, is an implementation detail and is not guaranteed to remain consistent.',
      }),
    ),
    rawTimestampNanos: Type.Optional(
      Type.String({ description: 'The raw timestamp from the original SensorEvent.' }),
    ),
    startTimeNanos: Type.Optional(
      Type.String({
        description:
          'The start time of the interval represented by this data point, in nanoseconds since epoch.',
      }),
    ),
    value: Type.Optional(
      Type.Array(ValueSchema, {
        description:
          "Values of each data type field for the data point. It is expected that each value corresponding to a data type field will occur in the same order that the field is listed with in the data type specified in a data source. Only one of integer and floating point fields will be populated, depending on the format enum value within data source's type field.",
      }),
    ),
  },
  {
    ref: 'DataPoint',
    description:
      'Represents a single data point, generated by a particular data source. A data point holds a value for each field, an end timestamp and an optional start time. The exact semantics of each of these attributes are specified in the documentation for the particular data type. A data point can represent an instantaneous measurement, reading or input observation, as well as averages or aggregates over a time interval. Check the data type documentation to determine which is the case for a particular data type. Data points always contain one value for each field of the data type.',
  },
)

export type DataPoint = Static<typeof DataPointSchema>

export const DatasetSchema = Type.Object(
  {
    dataSourceId: Type.Optional(
      Type.String({
        description:
          'The data stream ID of the data source that created the points in this dataset.',
      }),
    ),
    maxEndTimeNs: Type.Optional(
      Type.String({
        description:
          'The largest end time of all data points in this possibly partial representation of the dataset. Time is in nanoseconds from epoch. This should also match the second part of the dataset identifier.',
      }),
    ),
    minStartTimeNs: Type.Optional(
      Type.String({
        description:
          'The smallest start time of all data points in this possibly partial representation of the dataset. Time is in nanoseconds from epoch. This should also match the first part of the dataset identifier.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'This token will be set when a dataset is received in response to a GET request and the dataset is too large to be included in a single response. Provide this value in a subsequent GET request to return the next page of data points within this dataset.',
      }),
    ),
    point: Type.Optional(
      Type.Array(DataPointSchema, {
        description:
          'A partial list of data points contained in the dataset, ordered by endTimeNanos. This list is considered complete when retrieving a small dataset and partial when patching a dataset or retrieving a dataset that is too large to include in a single response.',
      }),
    ),
  },
  {
    ref: 'Dataset',
    description:
      'A dataset represents a projection container for data points. They do not carry any info of their own. Datasets represent a set of data points from a particular data source. A data point can be found in more than one dataset.',
  },
)

export type Dataset = Static<typeof DatasetSchema>

export const ApplicationSchema = Type.Object(
  {
    detailsUrl: Type.Optional(
      Type.String({
        description: 'An optional URI that can be used to link back to the application.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this application. This is required for REST clients, but we do not enforce uniqueness of this name. It is provided as a matter of convenience for other developers who would like to identify which REST created an Application or Data Source.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          'Package name for this application. This is used as a unique identifier when created by Android applications, but cannot be specified by REST clients. REST clients will have their developer project number reflected into the Data Source data stream IDs, instead of the packageName.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Version of the application. You should update this field whenever the application changes in a way that affects the computation of the data.',
      }),
    ),
  },
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const SessionSchema = Type.Object(
  {
    activeTimeMillis: Type.Optional(
      Type.String({
        description:
          'Session active time. While start_time_millis and end_time_millis define the full session time, the active time can be shorter and specified by active_time_millis. If the inactive time during the session is known, it should also be inserted via a com.google.activity.segment data point with a STILL activity value',
      }),
    ),
    activityType: Type.Optional(
      Type.Integer({ description: 'The type of activity this session represents.' }),
    ),
    application: Type.Optional(ApplicationSchema),
    description: Type.Optional(Type.String({ description: 'A description for this session.' })),
    endTimeMillis: Type.Optional(
      Type.String({ description: 'An end time, in milliseconds since epoch, inclusive.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'A client-generated identifier that is unique across all sessions owned by this particular user.',
      }),
    ),
    modifiedTimeMillis: Type.Optional(
      Type.String({
        description: 'A timestamp that indicates when the session was last modified.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'A human readable name of the session.' })),
    startTimeMillis: Type.Optional(
      Type.String({ description: 'A start time, in milliseconds since epoch, inclusive.' }),
    ),
  },
  {
    ref: 'Session',
    description:
      'Sessions contain metadata, such as a user-friendly name and time interval information.',
  },
)

export type Session = Static<typeof SessionSchema>

export const AggregateBucketSchema = Type.Object(
  {
    activity: Type.Optional(
      Type.Integer({
        description: 'Available for Bucket.Type.ACTIVITY_TYPE, Bucket.Type.ACTIVITY_SEGMENT',
      }),
    ),
    dataset: Type.Optional(
      Type.Array(DatasetSchema, {
        description: 'There will be one dataset per AggregateBy in the request.',
      }),
    ),
    endTimeMillis: Type.Optional(
      Type.String({
        description:
          'The end time for the aggregated data, in milliseconds since epoch, inclusive.',
      }),
    ),
    session: Type.Optional(SessionSchema),
    startTimeMillis: Type.Optional(
      Type.String({
        description:
          'The start time for the aggregated data, in milliseconds since epoch, inclusive.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('time'),
          Type.Literal('session'),
          Type.Literal('activityType'),
          Type.Literal('activitySegment'),
        ],
        {
          description:
            'The type of a bucket signifies how the data aggregation is performed in the bucket.',
        },
      ),
    ),
  },
  { ref: 'AggregateBucket' },
)

export type AggregateBucket = Static<typeof AggregateBucketSchema>

export const AggregateBySchema = Type.Object(
  {
    dataSourceId: Type.Optional(
      Type.String({
        description:
          'A data source ID to aggregate. Only data from the specified data source ID will be included in the aggregation. If specified, this data source must exist; the OAuth scopes in the supplied credentials must grant read access to this data type. The dataset in the response will have the same data source ID. Note: Data can be aggregated by either the dataTypeName or the dataSourceId, not both.',
      }),
    ),
    dataTypeName: Type.Optional(
      Type.String({
        description:
          'The data type to aggregate. All data sources providing this data type will contribute data to the aggregation. The response will contain a single dataset for this data type name. The dataset will have a data source ID of derived::com.google.android.gms:aggregated. If the user has no data for this data type, an empty data set will be returned. Note: Data can be aggregated by either the dataTypeName or the dataSourceId, not both.',
      }),
    ),
  },
  { ref: 'AggregateBy', description: 'The specification of which data to aggregate.' },
)

export type AggregateBy = Static<typeof AggregateBySchema>

export const BucketByActivitySchema = Type.Object(
  {
    activityDataSourceId: Type.Optional(
      Type.String({
        description:
          'The default activity stream will be used if a specific activityDataSourceId is not specified.',
      }),
    ),
    minDurationMillis: Type.Optional(
      Type.String({
        description:
          'Specifies that only activity segments of duration longer than minDurationMillis are considered and used as a container for aggregated data.',
      }),
    ),
  },
  { ref: 'BucketByActivity' },
)

export type BucketByActivity = Static<typeof BucketByActivitySchema>

export const BucketBySessionSchema = Type.Object(
  {
    minDurationMillis: Type.Optional(
      Type.String({
        description:
          'Specifies that only sessions of duration longer than minDurationMillis are considered and used as a container for aggregated data.',
      }),
    ),
  },
  { ref: 'BucketBySession' },
)

export type BucketBySession = Static<typeof BucketBySessionSchema>

export const BucketByTimePeriodSchema = Type.Object(
  {
    timeZoneId: Type.Optional(Type.String({ description: 'org.joda.timezone.DateTimeZone' })),
    type: Type.Optional(
      Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
    ),
    value: Type.Optional(Type.Integer()),
  },
  { ref: 'BucketByTimePeriod' },
)

export type BucketByTimePeriod = Static<typeof BucketByTimePeriodSchema>

export const BucketByTimeSchema = Type.Object(
  {
    durationMillis: Type.Optional(
      Type.String({
        description:
          'Specifies that result buckets aggregate data by exactly durationMillis time frames. Time frames that contain no data will be included in the response with an empty dataset.',
      }),
    ),
    period: Type.Optional(BucketByTimePeriodSchema),
  },
  { ref: 'BucketByTime' },
)

export type BucketByTime = Static<typeof BucketByTimeSchema>

export const AggregateRequestSchema = Type.Object(
  {
    aggregateBy: Type.Optional(
      Type.Array(AggregateBySchema, {
        description:
          'The specification of data to be aggregated. At least one aggregateBy spec must be provided. All data that is specified will be aggregated using the same bucketing criteria. There will be one dataset in the response for every aggregateBy spec.',
      }),
    ),
    bucketByActivitySegment: Type.Optional(BucketByActivitySchema),
    bucketByActivityType: Type.Optional(BucketByActivitySchema),
    bucketBySession: Type.Optional(BucketBySessionSchema),
    bucketByTime: Type.Optional(BucketByTimeSchema),
    endTimeMillis: Type.Optional(
      Type.String({
        description:
          'The end of a window of time. Data that intersects with this time window will be aggregated. The time is in milliseconds since epoch, inclusive. The maximum allowed difference between start_time_millis // and end_time_millis is 7776000000 (roughly 90 days).',
      }),
    ),
    filteredDataQualityStandard: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('dataQualityUnknown'),
          Type.Literal('dataQualityBloodPressureEsh2002'),
          Type.Literal('dataQualityBloodPressureEsh2010'),
          Type.Literal('dataQualityBloodPressureAami'),
          Type.Literal('dataQualityBloodPressureBhsAA'),
          Type.Literal('dataQualityBloodPressureBhsAB'),
          Type.Literal('dataQualityBloodPressureBhsBA'),
          Type.Literal('dataQualityBloodPressureBhsBB'),
          Type.Literal('dataQualityBloodGlucoseIso151972003'),
          Type.Literal('dataQualityBloodGlucoseIso151972013'),
        ]),
        { description: 'DO NOT POPULATE THIS FIELD. It is ignored.' },
      ),
    ),
    startTimeMillis: Type.Optional(
      Type.String({
        description:
          'The start of a window of time. Data that intersects with this time window will be aggregated. The time is in milliseconds since epoch, inclusive.',
      }),
    ),
  },
  { ref: 'AggregateRequest', description: 'Next id: 10' },
)

export type AggregateRequest = Static<typeof AggregateRequestSchema>

export const AggregateResponseSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Array(AggregateBucketSchema, {
        description: 'A list of buckets containing the aggregated data.',
      }),
    ),
  },
  { ref: 'AggregateResponse' },
)

export type AggregateResponse = Static<typeof AggregateResponseSchema>

export const DataTypeFieldSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('integer'),
          Type.Literal('floatPoint'),
          Type.Literal('string'),
          Type.Literal('map'),
          Type.Literal('integerList'),
          Type.Literal('floatList'),
          Type.Literal('blob'),
        ],
        { description: 'The different supported formats for each field in a data type.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Defines the name and format of data. Unlike data type names, field names are not namespaced, and only need to be unique within the data type.',
      }),
    ),
    optional: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'DataTypeField',
    description:
      'In case of multi-dimensional data (such as an accelerometer with x, y, and z axes) each field represents one dimension. Each data type field has a unique name which identifies it. The field also defines the format of the data (int, float, etc.). This message is only instantiated in code and not used for wire comms or stored in any way.',
  },
)

export type DataTypeField = Static<typeof DataTypeFieldSchema>

export const DataTypeSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Array(DataTypeFieldSchema, {
        description: 'A field represents one dimension of a data type.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Each data type has a unique, namespaced, name. All data types in the com.google namespace are shared as part of the platform.',
      }),
    ),
  },
  { ref: 'DataType' },
)

export type DataType = Static<typeof DataTypeSchema>

export const DeviceSchema = Type.Object(
  {
    manufacturer: Type.Optional(
      Type.String({ description: 'Manufacturer of the product/hardware.' }),
    ),
    model: Type.Optional(
      Type.String({ description: 'End-user visible model name for the device.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('unknown'),
          Type.Literal('phone'),
          Type.Literal('tablet'),
          Type.Literal('watch'),
          Type.Literal('chestStrap'),
          Type.Literal('scale'),
          Type.Literal('headMounted'),
          Type.Literal('smartDisplay'),
        ],
        { description: 'A constant representing the type of the device.' },
      ),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'The serial number or other unique ID for the hardware. This field is obfuscated when read by any REST or Android client that did not create the data source. Only the data source creator will see the uid field in clear and normal form. The obfuscation preserves equality; that is, given two IDs, if id1 == id2, obfuscated(id1) == obfuscated(id2).',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Version string for the device hardware/software.' }),
    ),
  },
  {
    ref: 'Device',
    description:
      'Representation of an integrated device (such as a phone or a wearable) that can hold sensors. Each sensor is exposed as a data source. The main purpose of the device information contained in this class is to identify the hardware of a particular data source. This can be useful in different ways, including: - Distinguishing two similar sensors on different devices (the step counter on two nexus 5 phones, for instance) - Display the source of data to the user (by using the device make / model) - Treat data differently depending on sensor type (accelerometers on a watch may give different patterns than those on a phone) - Build different analysis models for each device/version. ',
  },
)

export type Device = Static<typeof DeviceSchema>

export const DataSourceSchema = Type.Object(
  {
    application: Type.Optional(ApplicationSchema),
    dataQualityStandard: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('dataQualityUnknown'),
          Type.Literal('dataQualityBloodPressureEsh2002'),
          Type.Literal('dataQualityBloodPressureEsh2010'),
          Type.Literal('dataQualityBloodPressureAami'),
          Type.Literal('dataQualityBloodPressureBhsAA'),
          Type.Literal('dataQualityBloodPressureBhsAB'),
          Type.Literal('dataQualityBloodPressureBhsBA'),
          Type.Literal('dataQualityBloodPressureBhsBB'),
          Type.Literal('dataQualityBloodGlucoseIso151972003'),
          Type.Literal('dataQualityBloodGlucoseIso151972013'),
        ]),
        {
          description:
            'DO NOT POPULATE THIS FIELD. It is never populated in responses from the platform, and is ignored in queries. It will be removed in a future version entirely.',
        },
      ),
    ),
    dataStreamId: Type.Optional(
      Type.String({
        description:
          "A unique identifier for the data stream produced by this data source. The identifier includes: - The physical device's manufacturer, model, and serial number (UID). - The application's package name or name. Package name is used when the data source was created by an Android application. The developer project number is used when the data source was created by a REST client. - The data source's type. - The data source's stream name. Note that not all attributes of the data source are used as part of the stream identifier. In particular, the version of the hardware/the application isn't used. This allows us to preserve the same stream through version updates. This also means that two DataSource objects may represent the same data stream even if they're not equal. The exact format of the data stream ID created by an Android application is: type:dataType.name:application.packageName:device.manufacturer:device.model:device.uid:dataStreamName The exact format of the data stream ID created by a REST client is: type:dataType.name:developer project number:device.manufacturer:device.model:device.uid:dataStreamName When any of the optional fields that make up the data stream ID are absent, they will be omitted from the data stream ID. The minimum viable data stream ID would be: type:dataType.name:developer project number Finally, the developer project number and device UID are obfuscated when read by any REST or Android client that did not create the data source. Only the data source creator will see the developer project number in clear and normal form. This means a client will see a different set of data_stream_ids than another client with different credentials.",
      }),
    ),
    dataStreamName: Type.Optional(
      Type.String({
        description:
          'The stream name uniquely identifies this particular data source among other data sources of the same type from the same underlying producer. Setting the stream name is optional, but should be done whenever an application exposes two streams for the same data type, or when a device has two equivalent sensors.',
      }),
    ),
    dataType: Type.Optional(DataTypeSchema),
    device: Type.Optional(DeviceSchema),
    name: Type.Optional(
      Type.String({ description: 'An end-user visible name for this data source.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('raw'), Type.Literal('derived')], {
        description:
          'A constant describing the type of this data source. Indicates whether this data source produces raw or derived data.',
      }),
    ),
  },
  {
    ref: 'DataSource',
    description:
      'Definition of a unique source of sensor data. Data sources can expose raw data coming from hardware sensors on local or companion devices. They can also expose derived data, created by transforming or merging other data sources. Multiple data sources can exist for the same data type. Every data point inserted into or read from this service has an associated data source. The data source contains enough information to uniquely identify its data, including the hardware device and the application that collected and/or transformed the data. It also holds useful metadata, such as the hardware and application versions, and the device type. Each data source produces a unique stream of data, with a unique identifier. Not all changes to data source affect the stream identifier, so that data collected by updated versions of the same application/device can still be considered to belong to the same data stream.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const ListDataPointChangesResponseSchema = Type.Object(
  {
    dataSourceId: Type.Optional(
      Type.String({
        description: 'The data stream ID of the data source with data point changes.',
      }),
    ),
    deletedDataPoint: Type.Optional(
      Type.Array(DataPointSchema, {
        description:
          'Deleted data points for the user. Note, for modifications this should be parsed before handling insertions.',
      }),
    ),
    insertedDataPoint: Type.Optional(
      Type.Array(DataPointSchema, { description: 'Inserted data points for the user.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'ListDataPointChangesResponse' },
)

export type ListDataPointChangesResponse = Static<typeof ListDataPointChangesResponseSchema>

export const ListDataSourcesResponseSchema = Type.Object(
  {
    dataSource: Type.Optional(
      Type.Array(DataSourceSchema, { description: 'A previously created data source.' }),
    ),
  },
  { ref: 'ListDataSourcesResponse' },
)

export type ListDataSourcesResponse = Static<typeof ListDataSourcesResponseSchema>

export const ListSessionsResponseSchema = Type.Object(
  {
    deletedSession: Type.Optional(
      Type.Array(SessionSchema, {
        description:
          'If includeDeleted is set to true in the request, and startTime and endTime are omitted, this will include sessions which were deleted since the last sync.',
      }),
    ),
    hasMoreData: Type.Optional(
      Type.Boolean({
        description:
          'Flag to indicate server has more data to transfer. DO NOT USE THIS FIELD. It is never populated in responses from the server.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The sync token which is used to sync further changes. This will only be provided if both startTime and endTime are omitted from the request.',
      }),
    ),
    session: Type.Optional(
      Type.Array(SessionSchema, {
        description:
          'Sessions with an end time that is between startTime and endTime of the request.',
      }),
    ),
  },
  { ref: 'ListSessionsResponse' },
)

export type ListSessionsResponse = Static<typeof ListSessionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/fitness.activity.read':
          'Use Google Fit to see and store your physical activity data',
        'https://www.googleapis.com/auth/fitness.activity.write':
          'Add to your Google Fit physical activity data',
        'https://www.googleapis.com/auth/fitness.blood_glucose.read':
          'See info about your blood glucose in Google Fit. I consent to Google sharing my blood glucose information with this app.',
        'https://www.googleapis.com/auth/fitness.blood_glucose.write':
          'Add info about your blood glucose to Google Fit. I consent to Google using my blood glucose information with this app.',
        'https://www.googleapis.com/auth/fitness.blood_pressure.read':
          'See info about your blood pressure in Google Fit. I consent to Google sharing my blood pressure information with this app.',
        'https://www.googleapis.com/auth/fitness.blood_pressure.write':
          'Add info about your blood pressure in Google Fit. I consent to Google using my blood pressure information with this app.',
        'https://www.googleapis.com/auth/fitness.body.read':
          'See info about your body measurements in Google Fit',
        'https://www.googleapis.com/auth/fitness.body.write':
          'Add info about your body measurements to Google Fit',
        'https://www.googleapis.com/auth/fitness.body_temperature.read':
          'See info about your body temperature in Google Fit. I consent to Google sharing my body temperature information with this app.',
        'https://www.googleapis.com/auth/fitness.body_temperature.write':
          'Add to info about your body temperature in Google Fit. I consent to Google using my body temperature information with this app.',
        'https://www.googleapis.com/auth/fitness.heart_rate.read':
          'See your heart rate data in Google Fit. I consent to Google sharing my heart rate information with this app.',
        'https://www.googleapis.com/auth/fitness.heart_rate.write':
          'Add to your heart rate data in Google Fit. I consent to Google using my heart rate information with this app.',
        'https://www.googleapis.com/auth/fitness.location.read':
          'See your Google Fit speed and distance data',
        'https://www.googleapis.com/auth/fitness.location.write':
          'Add to your Google Fit location data',
        'https://www.googleapis.com/auth/fitness.nutrition.read':
          'See info about your nutrition in Google Fit',
        'https://www.googleapis.com/auth/fitness.nutrition.write':
          'Add to info about your nutrition in Google Fit',
        'https://www.googleapis.com/auth/fitness.oxygen_saturation.read':
          'See info about your oxygen saturation in Google Fit. I consent to Google sharing my oxygen saturation information with this app.',
        'https://www.googleapis.com/auth/fitness.oxygen_saturation.write':
          'Add info about your oxygen saturation in Google Fit. I consent to Google using my oxygen saturation information with this app.',
        'https://www.googleapis.com/auth/fitness.reproductive_health.read':
          'See info about your reproductive health in Google Fit. I consent to Google sharing my reproductive health information with this app.',
        'https://www.googleapis.com/auth/fitness.reproductive_health.write':
          'Add info about your reproductive health in Google Fit. I consent to Google using my reproductive health information with this app.',
        'https://www.googleapis.com/auth/fitness.sleep.read':
          'See your sleep data in Google Fit. I consent to Google sharing my sleep information with this app.',
        'https://www.googleapis.com/auth/fitness.sleep.write':
          'Add to your sleep data in Google Fit. I consent to Google using my sleep information with this app.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/fitness.activity.read':
          'Use Google Fit to see and store your physical activity data',
        'https://www.googleapis.com/auth/fitness.activity.write':
          'Add to your Google Fit physical activity data',
        'https://www.googleapis.com/auth/fitness.blood_glucose.read':
          'See info about your blood glucose in Google Fit. I consent to Google sharing my blood glucose information with this app.',
        'https://www.googleapis.com/auth/fitness.blood_glucose.write':
          'Add info about your blood glucose to Google Fit. I consent to Google using my blood glucose information with this app.',
        'https://www.googleapis.com/auth/fitness.blood_pressure.read':
          'See info about your blood pressure in Google Fit. I consent to Google sharing my blood pressure information with this app.',
        'https://www.googleapis.com/auth/fitness.blood_pressure.write':
          'Add info about your blood pressure in Google Fit. I consent to Google using my blood pressure information with this app.',
        'https://www.googleapis.com/auth/fitness.body.read':
          'See info about your body measurements in Google Fit',
        'https://www.googleapis.com/auth/fitness.body.write':
          'Add info about your body measurements to Google Fit',
        'https://www.googleapis.com/auth/fitness.body_temperature.read':
          'See info about your body temperature in Google Fit. I consent to Google sharing my body temperature information with this app.',
        'https://www.googleapis.com/auth/fitness.body_temperature.write':
          'Add to info about your body temperature in Google Fit. I consent to Google using my body temperature information with this app.',
        'https://www.googleapis.com/auth/fitness.heart_rate.read':
          'See your heart rate data in Google Fit. I consent to Google sharing my heart rate information with this app.',
        'https://www.googleapis.com/auth/fitness.heart_rate.write':
          'Add to your heart rate data in Google Fit. I consent to Google using my heart rate information with this app.',
        'https://www.googleapis.com/auth/fitness.location.read':
          'See your Google Fit speed and distance data',
        'https://www.googleapis.com/auth/fitness.location.write':
          'Add to your Google Fit location data',
        'https://www.googleapis.com/auth/fitness.nutrition.read':
          'See info about your nutrition in Google Fit',
        'https://www.googleapis.com/auth/fitness.nutrition.write':
          'Add to info about your nutrition in Google Fit',
        'https://www.googleapis.com/auth/fitness.oxygen_saturation.read':
          'See info about your oxygen saturation in Google Fit. I consent to Google sharing my oxygen saturation information with this app.',
        'https://www.googleapis.com/auth/fitness.oxygen_saturation.write':
          'Add info about your oxygen saturation in Google Fit. I consent to Google using my oxygen saturation information with this app.',
        'https://www.googleapis.com/auth/fitness.reproductive_health.read':
          'See info about your reproductive health in Google Fit. I consent to Google sharing my reproductive health information with this app.',
        'https://www.googleapis.com/auth/fitness.reproductive_health.write':
          'Add info about your reproductive health in Google Fit. I consent to Google using my reproductive health information with this app.',
        'https://www.googleapis.com/auth/fitness.sleep.read':
          'See your sleep data in Google Fit. I consent to Google sharing my sleep information with this app.',
        'https://www.googleapis.com/auth/fitness.sleep.write':
          'Add to your sleep data in Google Fit. I consent to Google using my sleep information with this app.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
