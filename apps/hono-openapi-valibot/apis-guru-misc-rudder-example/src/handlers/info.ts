import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('apiGeneralInformations'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    availableVersions: v.array(ApiVersionsSchema),
                    documentation: v.pipe(
                      v.string(),
                      v.description('Link to Rudder API description'),
                    ),
                    endpoints: v.array(ApiEndpointsSchema),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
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
                v.object({
                  action: v.pipe(
                    v.literal('apiInformations'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    documentation: v.pipe(
                      v.string(),
                      v.description('Link to Rudder API description'),
                    ),
                    endpointName: v.pipe(
                      v.string(),
                      v.description(
                        'The endpoint name as key and the endpoint description as value',
                      ),
                    ),
                    endpoints: v.array(
                      v.pipe(
                        v.partial(v.object({ httpVerb: v.any(), version: ApiVersionSchema })),
                        v.description('Supported path and version for that endpoint'),
                        v.metadata({
                          examples: [
                            '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                          ],
                        }),
                      ),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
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
      v.object({
        endpointName: v.pipe(v.string(), v.metadata({ examples: ['listAcceptedNodes'] })),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('apiSubInformations'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    availableVersions: v.array(ApiVersionsSchema),
                    documentation: v.pipe(
                      v.string(),
                      v.description('Link to Rudder API description'),
                    ),
                    endpoints: v.array(ApiEndpointsSchema),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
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
      v.object({ sectionId: v.pipe(v.string(), v.metadata({ examples: ['nodes'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
