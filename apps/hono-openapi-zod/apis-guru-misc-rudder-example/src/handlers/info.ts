import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z
                    .literal('apiGeneralInformations')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    availableVersions: z.array(ApiVersionsSchema),
                    documentation: z
                      .string()
                      .meta({ description: 'Link to Rudder API description' }),
                    endpoints: z.array(ApiEndpointsSchema),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('apiInformations')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    documentation: z
                      .string()
                      .meta({ description: 'Link to Rudder API description' }),
                    endpointName: z
                      .string()
                      .meta({
                        description:
                          'The endpoint name as key and the endpoint description as value',
                      }),
                    endpoints: z.array(
                      z
                        .object({
                          httpVerb: z.any().exactOptional(),
                          version: ApiVersionSchema.exactOptional(),
                        })
                        .meta({
                          description: 'Supported path and version for that endpoint',
                          examples: [
                            '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                          ],
                        }),
                    ),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({ endpointName: z.string().meta({ examples: ['listAcceptedNodes'] }) }),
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
                z.object({
                  action: z
                    .literal('apiSubInformations')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    availableVersions: z.array(ApiVersionsSchema),
                    documentation: z
                      .string()
                      .meta({ description: 'Link to Rudder API description' }),
                    endpoints: z.array(ApiEndpointsSchema),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator('param', z.object({ sectionId: z.string().meta({ examples: ['nodes'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
