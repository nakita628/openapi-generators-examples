import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, IntercomVersionSchema, SegmentSchema, SegmentListSchema } from '../components'

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    describeRoute({
      summary: 'List all segments',
      tags: ['Segments'],
      operationId: 'listSegments',
      description:
        'You can fetch a list of all segments.\n\nSegment names are returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'segment.list',
                    segments: [
                      {
                        type: 'segment',
                        id: '6762f25c1bb69f9f2193bc22',
                        name: 'John segment',
                        created_at: 1734537820,
                        updated_at: 1734537820,
                        person_type: 'user',
                      },
                      {
                        type: 'segment',
                        id: '6762f25c1bb69f9f2193bc23',
                        name: 'Jane segment',
                        created_at: 1734537820,
                        updated_at: 1734537820,
                        person_type: 'user',
                      },
                    ],
                  },
                },
              },
              schema: resolver(SegmentListSchema),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b1939528-98f0-4a63-a442-2cc9203fc8c7',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '5fa31c82-7d64-4e09-b1a7-9c48d0e35b61',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          include_count: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          type: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/:segment_id',
    describeRoute({
      summary: 'Retrieve a segment',
      tags: ['Segments'],
      operationId: 'retrieveSegment',
      description:
        'You can fetch the details of a single segment.\n\nThe segment name is returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'segment',
                    id: '6762f25f1bb69f9f2193bc26',
                    name: 'John segment',
                    created_at: 1734537823,
                    updated_at: 1734537823,
                    person_type: 'user',
                  },
                },
              },
              schema: resolver(SegmentSchema),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'be0d5309-d722-4d2a-aae9-77f4bc0a2cd0',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '36b0d794-82ce-4a15-9f63-71d4ea80c592',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
        },
        '404': {
          description: 'Segment not found',
          content: {
            'application/json': {
              examples: {
                'Segment not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'bd697cc6-7757-488c-a89f-16e6feaf7585',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
        },
      },
    }),
    validator('param', v.object({ segment_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          include_count: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
