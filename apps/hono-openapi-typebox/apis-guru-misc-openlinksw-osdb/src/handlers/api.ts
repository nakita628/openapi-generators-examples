import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionHelpResponseSchema,
  DescribeActionResponseSchema,
  DescribeServiceResponseSchema,
  ErrorModelSchema,
  ExecBodySchema,
  ListActionsResponseSchema,
  ListServicesResponseSchema,
  LoginResponseSchema,
  LogoutResponseSchema,
} from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1/actions/:serviceId',
    describeRoute({
      description:
        'Returns an array of action descriptions for the actions supported by the given service',
      operationId: 'listActions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/actions/:service_id',
                method: 'list_actions',
                response: [
                  {
                    action_id: 'read',
                    description: "List a container's details and contents",
                    entry_point: {
                      content_types: ['application/ld+json', 'text/turtle'],
                      description: 'Retrieve a description of an LDP resource or container',
                      encoding_types: null,
                      http_method: 'GET',
                      name: 'LDP Read - Retrieve a resource description',
                      parameters: [
                        {
                          description: 'The URL of an LDPR or LDPC. LDPCs must be terminated by /',
                          display_name: 'Resource URL',
                          parameter_name: 'ldpResourceUri',
                          permitted_values: null,
                          required: 1,
                          type: 'uri',
                        },
                      ],
                      url: null,
                      url_template: '(ldpResourceUri)',
                    },
                  },
                  {
                    action_id: 'update',
                    description: 'Update an LDP RDF resource',
                    entry_point: {
                      content_types: ['text/html'],
                      description: 'Update an RDF resource (LDP-RS) including containers (LDPCs)',
                      encoding_types: ['text/turtle'],
                      http_method: 'PUT',
                      name: 'LDP-RS Update - Update an RDF resource',
                      parameters: [
                        {
                          description: 'The URL of an LDPR or LDPC. LDPCs must be terminated by /',
                          display_name: 'Resource URL',
                          parameter_name: 'ldpResourceUri',
                          permitted_values: null,
                          required: 1,
                          type: 'uri',
                        },
                      ],
                      url: null,
                      url_template: '(ldpResourceUri)',
                    },
                  },
                  {
                    action_id: 'delete',
                    description: 'Delete an LDP resource',
                    entry_point: {
                      content_types: '',
                      description: 'Deletes an LDP resource or container',
                      encoding_types: null,
                      http_method: 'DELETE',
                      name: 'LDP Delete - Delete an LDP resource',
                      parameters: [
                        {
                          description: 'The URL of an LDPR or LDPC. LDPCs must be terminated by /',
                          display_name: 'Resource URL',
                          parameter_name: 'ldpResourceUri',
                          permitted_values: null,
                          required: 1,
                          type: 'uri',
                        },
                      ],
                      url: null,
                      url_template: '(ldpResourceUri)',
                    },
                  },
                  {
                    action_id: 'create',
                    description: 'Create an LDP RDF resource',
                    entry_point: {
                      content_types: ['text/html'],
                      description: 'Create an RDF resource (LDP-RS) including containers (LDPCs)',
                      encoding_types: ['text/turtle'],
                      http_method: 'POST',
                      name: 'LDP-RS Create - Create an RDF resource',
                      parameters: [
                        {
                          description: 'The suggested name (slug) for the new resource',
                          display_name: 'Suggested name',
                          parameter_name: 'Slug',
                          permitted_values: null,
                          required: 1,
                          type: 'header',
                        },
                        {
                          description: 'The URL of an LDPR or LDPC. LDPCs must be terminated by /',
                          display_name: 'Resource URL',
                          parameter_name: 'ldpResourceUri',
                          permitted_values: null,
                          required: 1,
                          type: 'uri',
                        },
                      ],
                      url: null,
                      url_template: '(ldpResourceUri)',
                    },
                  },
                ],
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(ListActionsResponseSchema)),
            },
          },
          description:
            'An array of action descriptions for the actions supported by the given service.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List actions',
      tags: ['OSDB'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId',
    describeRoute({
      description: 'Returns a description of a given service action.',
      operationId: 'describeAction',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/actions/:service_id/:action_id',
                method: 'describe_action',
                response: {
                  action_id: 'products',
                  description:
                    'Returns information about the Uber products offered at a given location',
                  entry_point: {
                    content_types: [
                      'application/json',
                      'text/turtle',
                      'application/rdf+xml',
                      'application/ld+json',
                    ],
                    description:
                      'The Products endpoint returns information about the Uber products offered at a given location. \n    The response includes the display name and other details about each product.\n    \n    This endpoint does not reflect real-time availability of the products. Please use the Time \n    Estimates endpoint to determine real-time availability and ETAs of products.\n\n    In some markets, the list of products returned from this endpoint may vary by the time of \n    day due to time restrictions on when that product may be utilized.\n   ',
                    encoding_types: null,
                    http_method: 'GET',
                    name: 'Products — Uber products at a given location',
                    parameters: [
                      {
                        description: 'Longitude component of location',
                        display_name: 'Longitude',
                        parameter_name: 'longitude',
                        permitted_values: null,
                        required: 1,
                        type: 'query',
                      },
                      {
                        description: 'Latitude component of location',
                        display_name: 'Latitude',
                        parameter_name: 'latitude',
                        permitted_values: null,
                        required: 1,
                        type: 'query',
                      },
                    ],
                    url: 'https://sandbox-api.uber.com/v1/products',
                    url_template: 'https://sandbox-api.uber.com/v1/products(?latitude,longitude)',
                  },
                },
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(DescribeActionResponseSchema)),
            },
          },
          description: 'A single action description',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Describe action',
      tags: ['OSDB'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), actionId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/actions/:serviceId/:actionId/exec',
    describeRoute({
      description:
        'Executes a registered service action and returns any output from the action.\nThe data returned in the POST response body may be: \n* the raw action output, \n* a URL encapsulating the action request which executes the action when dereferenced  (only for actions using GET), \n* RDF generated from the action output,\n* a URL to an RDF viewer\'s display of the generated RDF.\n\nAny parameters required by the action are supplied as a JSON object in the POST body. The parameter types supported are: "query", "header", "uri", "path" and "body".  The parameter type determines where a supplied parameter value is inserted into the HTTP request constructed by OSDB to invoke the target service action. In addition to native parameters required by the service action, \'Execute action\' accepts some OSDB-specific parameters.<br/><br/>\n\n**Examples**\n* ```curl -ik -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec```  \n* ```curl -ikL -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823", "osdb:output_type":"generate_rdf", "osdb:response_format":"application/rdf+xml" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec``` \n* ```curl -ikL -X POST -d \'{ "latitude":"37.7759792", "longitude":"-122.41823", "osdb:output_type":"display_rdf" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/uber/products/exec``` \n* ```curl -ik -X POST -d \'{ "q":"skiing", "osdb:response_format": "application/rdf+xml" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/facet/search/exec``` \n* ```curl -ik -X POST -d \'{ "q":"skiing", "osdb:output_type": "url_only" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/facet/search/exec``` \n* ```curl -ik -X POST -d \'{ "Content-Location": "http://demo.openlinksw.co.uk/pubs", "osdb:body_data_src_url": "http://ods-qa.openlinksw.com/DAV/home/osdb/pubs.csv", "extractor": "csv", "osdb:response_format": "application/rdf+xml", "osdb:body_data_encoding": "text/csv" }\' -H \'Content-Type: application/json\' https://osdb.openlinksw.com/osdb/api/v1/actions/csv_transformer/transform/exec```',
      operationId: 'executeAction',
      responses: {
        '2XX': {
          content: {
            '*/*': {
              example: {
                description:
                  'The response from an action varies depending on the target service invoked by the action.',
              },
            },
          },
          description: 'Response from an OSDB action invocation.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Execute action',
      tags: ['OSDB'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), actionId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ExecBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/actions/:serviceId/:actionId/help',
    describeRoute({
      description: 'Returns the help text for a given service action',
      operationId: 'actionHelp',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/actions/:service_id/:action_id/help',
                method: 'action_help',
                response: {
                  action_id: 'search',
                  help_text:
                    "\nAction options:\n\n-s, --same_as [same_as]\n\tEnables owl:sameAs inferencing for facet search\n\tRequired: no\n\tPermitted values: yes\n-v, --view_type [view_type]\n\tSets the default view orientation\n\tRequired: no\n\tPermitted values: entity-types, attribute-names\n-l, --limit [limit]\n\tLimits the number of result set entities returned\n\tRequired: no\n-o, --offset [offset]\n\tSets the result set page size for scrolling\n\tRequired: no\n-q, --q <q>\n\tA word or phrase to be used for the Facet free text search. Multiple words should be delimited by '+'\n\tRequired: yes\n-u, --url_only [url_only]\n\tReturn only the action URL, not the action results\n\tRequired: no\n-r, --response_format [response_format]\n\tSets the response media type through an Accept header.\n\tRequired: no\n\tPermitted values: application/json, application/rdf+xml, text/html, text/turtle\n-t, --quality_values [quality_values]\n\tQuality value string. e.g. application/json;q=1.0,text/turtle;q=0.8,*/*;q=0.5. \n\t--response_format takes precedence.\n\tRequired: no\n",
                  service_id: 'facet',
                },
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(ActionHelpResponseSchema)),
            },
          },
          description: 'Action help text',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Action help',
      tags: ['OSDB'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), actionId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/login',
    describeRoute({
      description:
        'Logs a user into the OSDB server, authenticating them by their WebID and returning an OSDB session ID in cookie osdb.sid',
      operationId: 'login',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/login',
                method: 'login',
                response: {
                  user: 'http://ods-qa.openlinksw.com:8896/DAV/home/nobody/cmsb_ex_webid_170223.ttl#identity',
                },
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(LoginResponseSchema)),
            },
          },
          description: 'Confirmation of a successful OSDB login.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Login',
      tags: ['OSDB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/logout',
    describeRoute({
      description: 'Logs a user out of the OSDB server, ending their OSDB session',
      operationId: 'logout',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/logout',
                method: 'logout',
                response: {
                  user: 'http://ods-qa.openlinksw.com:8896/DAV/home/nobody/cmsb_ex_webid_170223.ttl#identity',
                },
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(LogoutResponseSchema)),
            },
          },
          description: 'Confirmation of a successful OSDB logout.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Logout',
      tags: ['OSDB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/services',
    describeRoute({
      description: 'Returns descriptions of all services registered with the OSDB server.',
      operationId: 'listServices',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/services',
                method: 'list_services',
                response: [
                  {
                    description: 'Host-independent Linked Data Platform service',
                    import_source_uri:
                      'http://ods-qa.openlinksw.com:8896/DAV/home/nobody/ldp_svc.host_independent.ttl',
                    service_id: 'ldp_generic',
                    service_name: 'LDP generic',
                  },
                  {
                    description: null,
                    import_source_uri:
                      'http://ods-qa.openlinksw.com:8896/DAV/home/nobody/fct_svc.ki.170103.cmsb.ttl',
                    service_id: 'anonymous_facet',
                    service_name: 'anonymous_facet',
                  },
                ],
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(ListServicesResponseSchema)),
            },
          },
          description:
            'An array of service descriptions for all services registered with the OSDB server',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'List services',
      tags: ['OSDB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/services',
    describeRoute({
      description: 'Loads a service description into the OSDB Service Registry',
      operationId: 'loadService',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/services',
                method: 'load_service',
                response: 'Loaded service description',
                status: 'success',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    api: Type.String({ description: 'The path of the REST API method' }),
                    method: Type.String({ description: 'The name of the REST API method' }),
                    response: Type.String({ description: 'Confirmation message' }),
                    status: Type.Optional(Type.Literal('success', { default: 'success' })),
                  }),
                ),
              ),
            },
          },
          description: 'loadService response',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Load service',
      tags: ['OSDB'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          service_description_url: Type.String({
            description: 'The URL of the resource containing the service description to load.',
          }),
          service_moniker: Type.Optional(
            Type.String({
              description:
                'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/services/:serviceId',
    describeRoute({
      description: 'Returns a description of a given service',
      operationId: 'describeService',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/services/:service_id',
                method: 'describe_service',
                response: {
                  description: 'Host-independent Linked Data Platform service',
                  import_source_uri:
                    'http://ods-qa.openlinksw.com:8896/DAV/home/nobody/ldp_svc.host_independent.ttl',
                  service_id: 'ldp_generic',
                  service_name: 'LDP generic',
                },
                status: 'success',
              },
              schema: resolver(toStandardSchemaV1(DescribeServiceResponseSchema)),
            },
          },
          description: 'A single service description',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Describe service',
      tags: ['OSDB'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/services/:serviceId',
    describeRoute({
      description: 'Removes a service description from the OSDB Service Registry',
      operationId: 'unloadService',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                api: '/osdb/api/v1/services',
                method: 'unload_service',
                response: 'Unloaded service csv_transformer from the Service Registry',
                status: 'success',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    api: Type.String({ description: 'The path of the REST API method' }),
                    method: Type.String({ description: 'The name of the REST API method' }),
                    response: Type.String({ description: 'Confirmation message' }),
                    status: Type.Optional(Type.Literal('success', { default: 'success' })),
                  }),
                ),
              ),
            },
          },
          description: 'unloadService response',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Unload service',
      tags: ['OSDB'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
