import { Elysia, t } from 'elysia'
import {
  ApplicationSchema,
  DataPointSchema,
  DataSourceSchema,
  DataTypeSchema,
  DataTypeFieldSchema,
  DatasetSchema,
  DeviceSchema,
  ListDataPointChangesResponseSchema,
  ListDataSourcesResponseSchema,
  MapValueSchema,
  ValueSchema,
  ValueMapValEntrySchema,
} from '../../components/schemas'
import { DatasourcesModel } from './model'

export const datasources = new Elysia()
  .model({
    Application: ApplicationSchema,
    DataPoint: DataPointSchema,
    DataSource: DataSourceSchema,
    DataType: DataTypeSchema,
    DataTypeField: DataTypeFieldSchema,
    Dataset: DatasetSchema,
    Device: DeviceSchema,
    ListDataPointChangesResponse: ListDataPointChangesResponseSchema,
    ListDataSourcesResponse: ListDataSourcesResponseSchema,
    MapValue: MapValueSchema,
    Value: ValueSchema,
    ValueMapValEntry: ValueMapValEntrySchema,
  })
  .get('/:userId/dataSources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesListParams,
    query: DatasourcesModel.fitnessUsersDataSourcesListQuery,
    response: { 200: 'ListDataSourcesResponse' },
    detail: {
      tags: ['users'],
      description:
        'Lists all data sources that are visible to the developer, using the OAuth scopes provided. The list is not exhaustive; the user may have private data sources that are only visible to other developers, or calls using other scopes.',
      operationId: 'fitness.users.dataSources.list',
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
    },
  })
  .post('/:userId/dataSources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesCreateParams,
    query: DatasourcesModel.fitnessUsersDataSourcesCreateQuery,
    body: 'DataSource',
    response: { 200: 'DataSource' },
    detail: {
      tags: ['users'],
      description:
        'Creates a new data source that is unique across all data sources belonging to this user. A data source is a unique source of sensor data. Data sources can expose raw data coming from hardware sensors on local or companion devices. They can also expose derived data, created by transforming or merging other data sources. Multiple data sources can exist for the same data type. Every data point in every dataset inserted into or read from the Fitness API has an associated data source. Each data source produces a unique stream of dataset updates, with a unique data source identifier. Not all changes to data source affect the data stream ID, so that data collected by updated versions of the same application/device can still be considered to belong to the same data source. Data sources are identified using a string generated by the server, based on the contents of the source being created. The dataStreamId field should not be set when invoking this method. It will be automatically generated by the server with the correct format. If a dataStreamId is set, it must match the format that the server would generate. This format is a combination of some fields from the data source, and has a specific order. If it doesn\'t match, the request will fail with an error. Specifying a DataType which is not a known type (beginning with "com.google.") will create a DataSource with a *custom data type*. Custom data types are only readable by the application that created them. Custom data types are *deprecated*; use standard data types instead. In addition to the data source fields included in the data source ID, the developer project number that is authenticated when creating the data source is included. This developer project number is obfuscated when read by any other developer reading public data types.',
      operationId: 'fitness.users.dataSources.create',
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
    },
  })
  .get('/:userId/dataSources/:dataSourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesGetParams,
    query: DatasourcesModel.fitnessUsersDataSourcesGetQuery,
    response: { 200: 'DataSource' },
    detail: {
      tags: ['users'],
      description: 'Returns the specified data source.',
      operationId: 'fitness.users.dataSources.get',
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
    },
  })
  .put('/:userId/dataSources/:dataSourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesUpdateParams,
    query: DatasourcesModel.fitnessUsersDataSourcesUpdateQuery,
    body: 'DataSource',
    response: { 200: 'DataSource' },
    detail: {
      tags: ['users'],
      description:
        'Updates the specified data source. The dataStreamId, dataType, type, dataStreamName, and device properties with the exception of version, cannot be modified. Data sources are identified by their dataStreamId.',
      operationId: 'fitness.users.dataSources.update',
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
    },
  })
  .delete('/:userId/dataSources/:dataSourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesDeleteParams,
    query: DatasourcesModel.fitnessUsersDataSourcesDeleteQuery,
    response: { 200: 'DataSource' },
    detail: {
      tags: ['users'],
      description:
        'Deletes the specified data source. The request will fail if the data source contains any data points.',
      operationId: 'fitness.users.dataSources.delete',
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
    },
  })
  .get('/:userId/dataSources/:dataSourceId/dataPointChanges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesDataPointChangesListParams,
    query: DatasourcesModel.fitnessUsersDataSourcesDataPointChangesListQuery,
    response: { 200: 'ListDataPointChangesResponse' },
    detail: {
      tags: ['users'],
      description: "Queries for user's data point changes for a particular data source.",
      operationId: 'fitness.users.dataSources.dataPointChanges.list',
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
    },
  })
  .get('/:userId/dataSources/:dataSourceId/datasets/:datasetId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesDatasetsGetParams,
    query: DatasourcesModel.fitnessUsersDataSourcesDatasetsGetQuery,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['users'],
      description:
        'Returns a dataset containing all data points whose start and end times overlap with the specified range of the dataset minimum start time and maximum end time. Specifically, any data point whose start time is less than or equal to the dataset end time and whose end time is greater than or equal to the dataset start time.',
      operationId: 'fitness.users.dataSources.datasets.get',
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
    },
  })
  .delete('/:userId/dataSources/:dataSourceId/datasets/:datasetId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.fitnessUsersDataSourcesDatasetsDeleteParams,
    query: DatasourcesModel.fitnessUsersDataSourcesDatasetsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description:
        'Performs an inclusive delete of all data points whose start and end times have any overlap with the time range specified by the dataset ID. For most data types, the entire data point will be deleted. For data types where the time span represents a consistent value (such as com.google.activity.segment), and a data point straddles either end point of the dataset, only the overlapping portion of the data point will be deleted.',
      operationId: 'fitness.users.dataSources.datasets.delete',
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
    },
  })
  .patch(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DatasourcesModel.fitnessUsersDataSourcesDatasetsPatchParams,
      query: DatasourcesModel.fitnessUsersDataSourcesDatasetsPatchQuery,
      body: 'Dataset',
      response: { 200: 'Dataset' },
      detail: {
        tags: ['users'],
        description:
          'Adds data points to a dataset. The dataset need not be previously created. All points within the given dataset will be returned with subsquent calls to retrieve this dataset. Data points can belong to more than one dataset. This method does not use patch semantics: the data points provided are merely inserted, with no existing data replaced.',
        operationId: 'fitness.users.dataSources.datasets.patch',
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
      },
    },
  )
