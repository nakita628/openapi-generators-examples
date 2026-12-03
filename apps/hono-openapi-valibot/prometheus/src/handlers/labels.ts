import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, LabelsOutputBodySchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    describeRoute({
      tags: ['labels'],
      summary: 'Get label names',
      operationId: 'labels',
      responses: {
        '200': {
          description: 'Label names retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(LabelsOutputBodySchema),
              examples: {
                labelNames: {
                  summary: 'List of label names',
                  value: {
                    data: [
                      '__name__',
                      'active',
                      'address',
                      'alertmanager',
                      'alertname',
                      'alertstate',
                      'backend',
                      'branch',
                      'code',
                      'collector',
                      'component',
                      'device',
                      'env',
                      'endpoint',
                      'fstype',
                      'handler',
                      'instance',
                      'job',
                      'le',
                      'method',
                      'mode',
                      'name',
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving label names.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
          end: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
          'match[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    describeRoute({
      tags: ['labels'],
      summary: 'Get label names',
      operationId: 'labels-post',
      responses: {
        '200': {
          description: 'Label names retrieved successfully via POST.',
          content: {
            'application/json': {
              schema: resolver(LabelsOutputBodySchema),
              examples: {
                labelNames: {
                  summary: 'List of label names',
                  value: {
                    data: [
                      '__name__',
                      'active',
                      'address',
                      'alertmanager',
                      'alertname',
                      'alertstate',
                      'backend',
                      'branch',
                      'code',
                      'collector',
                      'component',
                      'device',
                      'env',
                      'endpoint',
                      'fstype',
                      'handler',
                      'instance',
                      'job',
                      'le',
                      'method',
                      'mode',
                      'name',
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving label names via POST.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.strictObject({
            start: v.pipe(
              v.string(),
              v.description('Form field: The start time of the query.'),
              v.metadata({ examples: ['2023-07-21T20:00:00.000Z'] }),
            ),
            end: v.pipe(
              v.string(),
              v.description('Form field: The end time of the query.'),
              v.metadata({ examples: ['2023-07-21T21:00:00.000Z'] }),
            ),
            'match[]': v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                'Form field: Series selector argument that selects the series from which to read the label names.',
              ),
              v.metadata({ examples: [['{job="prometheus"}']] }),
            ),
            limit: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Form field: The maximum number of label names to return.'),
              v.metadata({ examples: [100] }),
            ),
          }),
        ),
        v.description('POST request body for labels query.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
