import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const segmentsHandler = new Hono()
  .get(
    '/segments/accounts',
    describeRoute({
      description: 'Endpoint to list account segments.',
      operationId: 'getAccountSegments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.object({
                    data: v.array(
                      v.pipe(
                        v.object({ id: v.string(), name: v.string() }),
                        v.description('Segment details'),
                      ),
                    ),
                  }),
                ]),
              ),
            },
          },
          description: 'Account Segments',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.intersect([
                    v.pipe(
                      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                      v.description(
                        'The basic response containing the unique ID of the request and the response status',
                      ),
                    ),
                    v.pipe(
                      v.object({ message: v.string() }),
                      v.description('The message specifies what is done'),
                    ),
                  ]),
                  v.pipe(
                    v.object({
                      errors: v.pipe(
                        v.partial(
                          v.object({
                            fields: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('All input fields that seemed incorrect'),
                            ),
                            parameters: v.pipe(
                              v.partial(
                                v.object({
                                  header: v.record(v.string(), v.string()),
                                  path: v.record(v.string(), v.string()),
                                  query: v.record(v.string(), v.string()),
                                }),
                              ),
                              v.description(
                                'All query-, header- and path- parameters that seemed incorrect',
                              ),
                            ),
                          }),
                        ),
                        v.description('Map that sums up all received values that seemed incorrect'),
                      ),
                    }),
                    v.description('Specify the fields and/ or parameters that had errors'),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'The API Key provided is currently not enabled',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get account segments',
      tags: ['Segments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/users',
    describeRoute({
      description: 'Endpoint to list user segments.',
      operationId: 'getUserSegments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.object({
                    data: v.array(
                      v.pipe(
                        v.object({ id: v.string(), name: v.string() }),
                        v.description('Segment details'),
                      ),
                    ),
                  }),
                ]),
              ),
            },
          },
          description: 'User Segments',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.intersect([
                    v.pipe(
                      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                      v.description(
                        'The basic response containing the unique ID of the request and the response status',
                      ),
                    ),
                    v.pipe(
                      v.object({ message: v.string() }),
                      v.description('The message specifies what is done'),
                    ),
                  ]),
                  v.pipe(
                    v.object({
                      errors: v.pipe(
                        v.partial(
                          v.object({
                            fields: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('All input fields that seemed incorrect'),
                            ),
                            parameters: v.pipe(
                              v.partial(
                                v.object({
                                  header: v.record(v.string(), v.string()),
                                  path: v.record(v.string(), v.string()),
                                  query: v.record(v.string(), v.string()),
                                }),
                              ),
                              v.description(
                                'All query-, header- and path- parameters that seemed incorrect',
                              ),
                            ),
                          }),
                        ),
                        v.description('Map that sums up all received values that seemed incorrect'),
                      ),
                    }),
                    v.description('Specify the fields and/ or parameters that had errors'),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'The API Key provided is currently not enabled',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
                    v.description(
                      'The basic response containing the unique ID of the request and the response status',
                    ),
                  ),
                  v.pipe(
                    v.object({ message: v.string() }),
                    v.description('The message specifies what is done'),
                  ),
                ]),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get user segments',
      tags: ['Segments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
