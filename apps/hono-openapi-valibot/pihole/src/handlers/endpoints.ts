import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const endpointsHandler = new Hono().get(
  '/endpoints',
  describeRoute({
    summary: 'Get list of available API endpoints',
    tags: ['FTL information'],
    operationId: 'get_endpoints',
    description: 'This API hook returns the list of all available API endpoints.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                v.partial(
                  v.object({
                    endpoints: v.pipe(
                      v.partial(
                        v.object({
                          get: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  uri: v.pipe(v.string(), v.description('URI')),
                                  parameters: v.pipe(v.string(), v.description('Parameters')),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  { uri: '/api/dns/blocking', parameters: '' },
                                  { uri: '/api/dns/cache', parameters: '' },
                                  { uri: '/api/dns/port', parameters: '' },
                                  { uri: '/api/domains', parameters: '' },
                                  { uri: '/api/groups', parameters: '' },
                                  { uri: '/api/lists', parameters: '' },
                                ],
                              ],
                            }),
                          ),
                          post: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  uri: v.pipe(v.string(), v.description('URI')),
                                  parameters: v.pipe(v.string(), v.description('Parameters')),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  { uri: '/api/dns/blocking', parameters: '' },
                                  { uri: '/api/dns/cache', parameters: '' },
                                  { uri: '/api/dns/port', parameters: '' },
                                  { uri: '/api/domains', parameters: '' },
                                  { uri: '/api/groups', parameters: '' },
                                  { uri: '/api/lists', parameters: '' },
                                ],
                              ],
                            }),
                          ),
                          put: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  uri: v.pipe(v.string(), v.description('URI')),
                                  parameters: v.pipe(v.string(), v.description('Parameters')),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  { uri: '/api/dns/blocking', parameters: '' },
                                  { uri: '/api/dns/cache', parameters: '' },
                                  { uri: '/api/dns/port', parameters: '' },
                                  { uri: '/api/domains', parameters: '' },
                                  { uri: '/api/groups', parameters: '' },
                                  { uri: '/api/lists', parameters: '' },
                                ],
                              ],
                            }),
                          ),
                          patch: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  uri: v.pipe(v.string(), v.description('URI')),
                                  parameters: v.pipe(v.string(), v.description('Parameters')),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  { uri: '/api/dns/blocking', parameters: '' },
                                  { uri: '/api/dns/cache', parameters: '' },
                                  { uri: '/api/dns/port', parameters: '' },
                                  { uri: '/api/domains', parameters: '' },
                                  { uri: '/api/groups', parameters: '' },
                                  { uri: '/api/lists', parameters: '' },
                                ],
                              ],
                            }),
                          ),
                          delete: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  uri: v.pipe(v.string(), v.description('URI')),
                                  parameters: v.pipe(v.string(), v.description('Parameters')),
                                }),
                              ),
                            ),
                            v.metadata({
                              examples: [
                                [
                                  { uri: '/api/dns/blocking', parameters: '' },
                                  { uri: '/api/dns/cache', parameters: '' },
                                  { uri: '/api/dns/port', parameters: '' },
                                  { uri: '/api/domains', parameters: '' },
                                  { uri: '/api/groups', parameters: '' },
                                  { uri: '/api/lists', parameters: '' },
                                ],
                              ],
                            }),
                          ),
                        }),
                      ),
                      v.description('Endpoints'),
                    ),
                  }),
                ),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
