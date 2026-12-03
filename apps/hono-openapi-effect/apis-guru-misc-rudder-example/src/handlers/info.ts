import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../components'

export const infoHandler = new Hono()
  .get(
    '/info',
    describeRoute({
      description: 'List all endpoints and their version',
      operationId: 'apiGeneralInformations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('apiGeneralInformations').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      availableVersions: Schema.Array(ApiVersionsSchema),
                      documentation: Schema.String.annotate({
                        description: 'Link to Rudder API description',
                      }),
                      endpoints: Schema.Array(ApiEndpointsSchema),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'API endpoints',
        },
      },
      summary: 'List all endoints',
      tags: ['API Info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/details/:endpointName',
    describeRoute({
      description: 'Get the description and the list of supported version for one API endpoint',
      operationId: 'apiInformations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('apiInformations').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      documentation: Schema.String.annotate({
                        description: 'Link to Rudder API description',
                      }),
                      endpointName: Schema.String.annotate({
                        description:
                          'The endpoint name as key and the endpoint description as value',
                      }),
                      endpoints: Schema.Array(
                        Schema.Struct({
                          httpVerb: Schema.optionalKey(Schema.Unknown),
                          version: Schema.optionalKey(ApiVersionSchema),
                        }).annotate({
                          description: 'Supported path and version for that endpoint',
                          jsonSchemaExamples: [
                            '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                          ],
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'API Endpoint information',
        },
      },
      summary: 'Get information about one API endpoint',
      tags: ['API Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointName: Schema.String.annotate({ jsonSchemaExamples: ['listAcceptedNodes'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:sectionId',
    describeRoute({
      description: 'Get all endpoints in the given section with their supported version.',
      operationId: 'apiSubInformations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('apiSubInformations').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      availableVersions: Schema.Array(ApiVersionsSchema),
                      documentation: Schema.String.annotate({
                        description: 'Link to Rudder API description',
                      }),
                      endpoints: Schema.Array(ApiEndpointsSchema),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Endpoint information',
        },
      },
      summary: 'Get information on endpoint in a section',
      tags: ['API Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sectionId: Schema.String.annotate({ jsonSchemaExamples: ['nodes'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
