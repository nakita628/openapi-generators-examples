import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StagingTableInfoSchema, CreateStagingTableSchema } from '../components'

export const stagingTablesHandler = new Hono().post(
  '/staging-tables',
  describeRoute({
    operationId: 'createStagingTable',
    summary: 'Create a staging table',
    tags: ['Tables'],
    description:
      'Creates a new staging table instance. Staging tables are used during managed table creation. Creating a managed\ntable requires performing two actions – initializing the table data in cloud storage and creating the named\ntable entry in the catalog – and these should appear as an atomic operation to other operations on catalog\ntables. A staging table is used to allocate storage for the managed table, and the catalog_name.schema_name.name\nparameters provided in this request are used to initialize any required storage properties and determine the\nstorage URL that should be used for the data contained by this table.\n\nTemporary credentials can be obtained as though the staging table were a regular table to get access to the\nstaging table’s storage. After the table’s data is initialized, the staging table is “promoted” to a managed\ntable by creating a managed table with the same location as the staging table. This allows for the atomic\ncreation of a managed table that already has full data written to its storage location. Note: the name provided\nmust match the name used to initialize the staging table originally.\n\nWARNING: This API is experimental and may change in future versions.\n',
    responses: {
      '200': {
        description: 'The new staging table was successfully created.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StagingTableInfoSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(CreateStagingTableSchema)),
  (c) => { throw new Error('Not implemented') },
)
