import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DatasourceSchema } from '../components'

const t = initTRPC.create()

export const datasourcesRouter = t.router({
  getDatasources: t.procedure
    .output(
      type({
        action: type("'getAllDataSources'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasources: t.procedure
    .input(DatasourceSchema)
    .output(
      type({
        action: type("'createDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }).describe(
          'Information about the data sources',
        ),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesReload: t.procedure
    .output(
      type({
        action: type("'ReloadAllDatasourcesAllNodes'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesReloadDatasourceId: t.procedure
    .input(type({ datasourceId: 'string' }))
    .output(
      type({
        action: type("'ReloadOneDatasourceAllNodes'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasourcesDatasourceId: t.procedure
    .input(type({ datasourceId: 'string' }))
    .output(
      type({
        action: type("'getDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasourcesDatasourceId: t.procedure
    .input(
      type({
        datasourceId: 'string',
        'description?': type('string').describe(
          'Description of the goal of the data source to create.',
        ),
        'enabled?': type('boolean').describe('Enable or disable data source.'),
        'id?': type('string').describe('Unique identifier of the data source to create.'),
        'name?': type('string').describe('The human readable name of the data source to create.'),
        'runParameters?': type({
          'onGeneration?': type('boolean').describe(
            'Trigger a fetch at the beginning of a policy generation',
          ),
          'onNewNode?': type('boolean').describe(
            'Trigger a fetch when a new node is accepted, for that node',
          ),
          'schedule?': type({
            'type?': type("'scheduled' | 'notscheduled'").describe(
              '`scheduled` enables periodic update, `notscheduled` disables them',
            ),
          }).describe('Configure if data source should be fetch periodically'),
        }).describe(
          'Parameters to configure when the data source is fetched to update node properties.',
        ),
        'type?': type({
          'name?': type("'HTTP'").describe('Data source type name'),
          'parameters?': type({
            'checkSsl?': type('boolean').describe(
              'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
            ),
            'headers?': type(
              type({
                'name?': type('string').describe('Name of the header'),
                'value?': type('string').describe('Value of the header'),
              }),
            )
              .array()
              .describe('Represent HTTP headers for the query. Rudder expansion available.'),
            'path?': type('string').describe(
              'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
            ),
            'requestMethod?': type("'GET' | 'POST'").describe(
              'HTTP method to use to contact the URL.',
            ),
            'requestMode?': type({
              'name?': type("'byNode'").describe('Node by node strategy'),
            }).describe('Configure the strategy used to query the HTTP data source.'),
            'requestTimeout?': type('number.integer').describe(
              'Timeout in seconds for each HTTP request',
            ),
            'url?': type('string').describe('URL to contact. Rudder expansion available.'),
          }).describe(
            'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
          ),
        }).describe('Define and configure data source type.'),
        'updateTimeout?': type('number.integer').describe(
          'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
        ),
      }),
    )
    .output(
      type({
        action: type("'updateDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasourcesDatasourceId: t.procedure
    .input(type({ datasourceId: 'string' }))
    .output(
      type({
        action: type("'deleteDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
