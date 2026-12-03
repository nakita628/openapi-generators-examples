import { Elysia, t } from 'elysia'
import {
  ActionDescriptionSchema,
  ActionHelpSchema,
  ActionHelpResponseSchema,
  DescribeActionResponseSchema,
  DescribeServiceResponseSchema,
  EntryPointSchema,
  EntryPointParameterSchema,
  ErrorModelSchema,
  ExecBodySchema,
  ListActionsResponseSchema,
  ListServicesResponseSchema,
  LoginResponseSchema,
  LogoutResponseSchema,
  ServiceDescriptionSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ActionDescription: ActionDescriptionSchema,
    ActionHelp: ActionHelpSchema,
    ActionHelpResponse: ActionHelpResponseSchema,
    DescribeActionResponse: DescribeActionResponseSchema,
    DescribeServiceResponse: DescribeServiceResponseSchema,
    EntryPoint: EntryPointSchema,
    EntryPointParameter: EntryPointParameterSchema,
    ErrorModel: ErrorModelSchema,
    ExecBody: ExecBodySchema,
    ListActionsResponse: ListActionsResponseSchema,
    ListServicesResponse: ListServicesResponseSchema,
    LoginResponse: LoginResponseSchema,
    LogoutResponse: LogoutResponseSchema,
    ServiceDescription: ServiceDescriptionSchema,
  })
  .get('/api/v1/actions/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listActionsParams,
    response: { 200: 'ListActionsResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'List actions',
      description:
        'Returns an array of action descriptions for the actions supported by the given service',
      operationId: 'listActions',
    },
  })
  .get('/api/v1/actions/:serviceId/:actionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.describeActionParams,
    response: { 200: 'DescribeActionResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Describe action',
      description: 'Returns a description of a given service action.',
      operationId: 'describeAction',
    },
  })
  .post('/api/v1/actions/:serviceId/:actionId/exec', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.executeActionParams,
    body: 'ExecBody',
    response: { '2XX': t.Void(), default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Execute action',
      description:
        'Executes a registered service action and returns any output from the action.\nThe data returned in the POST response body may be: \n* the raw action output, \n* a URL encapsulating the action request which executes the action when dereferenced  (only for actions using GET), \n* RDF generated from the action output,\n* a URL to an RDF viewer\'s display of the generated RDF.\n\nAny parameters required by the action are supplied as a JSON object in the POST body. The parameter types supported are: "query", "header", "uri", "path" and "body".  The parameter type determines where a supplied parameter value is inserted into the HTTP request constructed by OSDB to invoke the target service action. In addition to native parameters required by the service action, \'Execute action\' accepts some OSDB-specific parameters.<br/><br/>\n\n**Examples**\n* ```curl -ik -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec```  \n* ```curl -ikL -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823", "osdb:output_type":"generate_rdf", "osdb:response_format":"application/rdf+xml" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec``` \n* ```curl -ikL -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823", "osdb:output_type":"display_rdf" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec``` \n* ```curl -ik -X POST -d \'{ "q":"skiing", "osdb:response_format": "application/rdf+xml" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/facet/search/exec``` \n* ```curl -ik -X POST -d \'{ "q":"skiing", "osdb:output_type": "url_only" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/facet/search/exec``` \n* ```curl -ik -X POST -d \'{ "Content-Location": "http://demo.openlinksw.co.uk/pubs", "osdb:body_data_src_url": "http://ods-qa.openlinksw.com/DAV/home/osdb/pubs.csv", "extractor": "csv", "osdb:response_format": "application/rdf+xml", "osdb:body_data_encoding": "text/csv" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/csv_transformer/transform/exec```',
      operationId: 'executeAction',
    },
  })
  .get('/api/v1/actions/:serviceId/:actionId/help', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.actionHelpParams,
    response: { 200: 'ActionHelpResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Action help',
      description: 'Returns the help text for a given service action',
      operationId: 'actionHelp',
    },
  })
  .get('/api/v1/login', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LoginResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Login',
      description:
        'Logs a user into the OSDB server, authenticating them by their WebID and returning an OSDB session ID in cookie osdb.sid',
      operationId: 'login',
    },
  })
  .get('/api/v1/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LogoutResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Logout',
      description: 'Logs a user out of the OSDB server, ending their OSDB session',
      operationId: 'logout',
    },
  })
  .get('/api/v1/services', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListServicesResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'List services',
      description: 'Returns descriptions of all services registered with the OSDB server.',
      operationId: 'listServices',
    },
  })
  .post('/api/v1/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.loadServiceBody,
    response: { 200: ApiModel.loadServiceResponse200, default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Load service',
      description: 'Loads a service description into the OSDB Service Registry',
      operationId: 'loadService',
    },
  })
  .get('/api/v1/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.describeServiceParams,
    response: { 200: 'DescribeServiceResponse', default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Describe service',
      description: 'Returns a description of a given service',
      operationId: 'describeService',
    },
  })
  .delete('/api/v1/services/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unloadServiceParams,
    response: { 200: ApiModel.unloadServiceResponse200, default: 'ErrorModel' },
    detail: {
      tags: ['OSDB'],
      summary: 'Unload service',
      description: 'Removes a service description from the OSDB Service Registry',
      operationId: 'unloadService',
    },
  })
