import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, LabelsOutputBodySchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(LabelsOutputBodySchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
          end: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time', description: 'RFC3339 timestamp.' }),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
            ),
          ),
          'match[]': Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(LabelsOutputBodySchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      toStandardSchemaV1(
        Type.Object(
          {
            start: Type.Optional(
              Type.String({
                description: 'Form field: The start time of the query.',
                examples: ['2023-07-21T20:00:00.000Z'],
              }),
            ),
            end: Type.Optional(
              Type.String({
                description: 'Form field: The end time of the query.',
                examples: ['2023-07-21T21:00:00.000Z'],
              }),
            ),
            'match[]': Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Form field: Series selector argument that selects the series from which to read the label names.',
                examples: [['{job="prometheus"}']],
              }),
            ),
            limit: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false, description: 'POST request body for labels query.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
