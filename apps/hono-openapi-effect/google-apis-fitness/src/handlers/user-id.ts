import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AggregateRequestSchema,
  AggregateResponseSchema,
  DataSourceSchema,
  DatasetSchema,
  ListDataPointChangesResponseSchema,
  ListDataSourcesResponseSchema,
  ListSessionsResponseSchema,
  SessionSchema,
} from '../components'

export const userIdHandler = new Hono()
  .get(
    '/:userId/dataSources',
    describeRoute({
      description:
        'Lists all data sources that are visible to the developer, using the OAuth scopes provided. The list is not exhaustive; the user may have private data sources that are only visible to other developers, or calls using other scopes.',
      operationId: 'fitness.users.dataSources.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDataSourcesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          dataTypeName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/dataSources',
    describeRoute({
      description:
        'Creates a new data source that is unique across all data sources belonging to this user. A data source is a unique source of sensor data. Data sources can expose raw data coming from hardware sensors on local or companion devices. They can also expose derived data, created by transforming or merging other data sources. Multiple data sources can exist for the same data type. Every data point in every dataset inserted into or read from the Fitness API has an associated data source. Each data source produces a unique stream of dataset updates, with a unique data source identifier. Not all changes to data source affect the data stream ID, so that data collected by updated versions of the same application/device can still be considered to belong to the same data source. Data sources are identified using a string generated by the server, based on the contents of the source being created. The dataStreamId field should not be set when invoking this method. It will be automatically generated by the server with the correct format. If a dataStreamId is set, it must match the format that the server would generate. This format is a combination of some fields from the data source, and has a specific order. If it doesn\'t match, the request will fail with an error. Specifying a DataType which is not a known type (beginning with "com.google.") will create a DataSource with a *custom data type*. Custom data types are only readable by the application that created them. Custom data types are *deprecated*; use standard data types instead. In addition to the data source fields included in the data source ID, the developer project number that is authenticated when creating the data source is included. This developer project number is obfuscated when read by any other developer reading public data types.',
      operationId: 'fitness.users.dataSources.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DataSourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/dataSources/:dataSourceId',
    describeRoute({
      description: 'Returns the specified data source.',
      operationId: 'fitness.users.dataSources.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DataSourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, dataSourceId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:userId/dataSources/:dataSourceId',
    describeRoute({
      description:
        'Updates the specified data source. The dataStreamId, dataType, type, dataStreamName, and device properties with the exception of version, cannot be modified. Data sources are identified by their dataStreamId.',
      operationId: 'fitness.users.dataSources.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DataSourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, dataSourceId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:userId/dataSources/:dataSourceId',
    describeRoute({
      description:
        'Deletes the specified data source. The request will fail if the data source contains any data points.',
      operationId: 'fitness.users.dataSources.delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DataSourceSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, dataSourceId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/dataSources/:dataSourceId/dataPointChanges',
    describeRoute({
      description: "Queries for user's data point changes for a particular data source.",
      operationId: 'fitness.users.dataSources.dataPointChanges.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDataPointChangesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, dataSourceId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    describeRoute({
      description:
        'Returns a dataset containing all data points whose start and end times overlap with the specified range of the dataset minimum start time and maximum end time. Specifically, any data point whose start time is less than or equal to the dataset end time and whose end time is greater than or equal to the dataset start time.',
      operationId: 'fitness.users.dataSources.datasets.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          dataSourceId: Schema.String,
          datasetId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    describeRoute({
      description:
        'Performs an inclusive delete of all data points whose start and end times have any overlap with the time range specified by the dataset ID. For most data types, the entire data point will be deleted. For data types where the time span represents a consistent value (such as com.google.activity.segment), and a data point straddles either end point of the dataset, only the overlapping portion of the data point will be deleted.',
      operationId: 'fitness.users.dataSources.datasets.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          dataSourceId: Schema.String,
          datasetId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    describeRoute({
      description:
        'Adds data points to a dataset. The dataset need not be previously created. All points within the given dataset will be returned with subsquent calls to retrieve this dataset. Data points can belong to more than one dataset. This method does not use patch semantics: the data points provided are merely inserted, with no existing data replaced.',
      operationId: 'fitness.users.dataSources.datasets.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          dataSourceId: Schema.String,
          datasetId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/dataset:aggregate',
    describeRoute({
      description:
        'Aggregates data of a certain type or stream into buckets divided by a given type of boundary. Multiple data sets of multiple types and from multiple sources can be aggregated into exactly one bucket type per request.',
      operationId: 'fitness.users.dataset.aggregate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AggregateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AggregateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/sessions',
    describeRoute({
      description: 'Lists sessions previously created.',
      operationId: 'fitness.users.sessions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSessionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_glucose.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.blood_pressure.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.body_temperature.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.heart_rate.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.location.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.location.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.nutrition.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.oxygen_saturation.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.reproductive_health.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.read'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.read'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          activityType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.String),
          includeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:userId/sessions/:sessionId',
    describeRoute({
      description: 'Updates or insert a given session.',
      operationId: 'fitness.users.sessions.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, sessionId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:userId/sessions/:sessionId',
    describeRoute({
      description: 'Deletes a session specified by the given session ID.',
      operationId: 'fitness.users.sessions.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.activity.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.activity.write'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/fitness.sleep.write'],
          Oauth2c: ['https://www.googleapis.com/auth/fitness.sleep.write'],
        },
      ],
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, sessionId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
