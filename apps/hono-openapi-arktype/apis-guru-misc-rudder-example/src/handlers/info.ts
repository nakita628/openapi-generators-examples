import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type("'apiGeneralInformations'").describe('The id of the action'),
                  data: type({
                    availableVersions: type(ApiVersionsSchema).array(),
                    documentation: type('string').describe('Link to Rudder API description'),
                    endpoints: type(ApiEndpointsSchema).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'apiInformations'").describe('The id of the action'),
                  data: type({
                    documentation: type('string').describe('Link to Rudder API description'),
                    endpointName: type('string').describe(
                      'The endpoint name as key and the endpoint description as value',
                    ),
                    endpoints: type(
                      type({ 'httpVerb?': 'unknown', 'version?': ApiVersionSchema }).describe(
                        'Supported path and version for that endpoint',
                      ),
                    ).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ endpointName: 'string' })),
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
                type({
                  action: type("'apiSubInformations'").describe('The id of the action'),
                  data: type({
                    availableVersions: type(ApiVersionsSchema).array(),
                    documentation: type('string').describe('Link to Rudder API description'),
                    endpoints: type(ApiEndpointsSchema).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ sectionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
