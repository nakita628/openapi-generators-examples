import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, IntercomVersionSchema, UnauthorizedResponse } from '../components'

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

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    describeRoute({
      summary: 'Download completed export job data',
      description:
        'Download the data from a completed reporting data export job.\n\n> Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_reporting_data` OAuth scope.\n',
      tags: ['Reporting Data Export'],
      responses: {
        '200': {
          description:
            'Export file downloaded. The CSV data is gzip-compressed and the response has a `Content-Encoding: gzip` header, so most HTTP clients decompress it automatically.',
          headers: {
            'Content-Encoding': {
              description: 'The encoding applied to the response body.',
              schema: { type: 'string', example: 'gzip' },
            },
          },
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description:
            'When the job is not found, was created by a different teammate, or is not complete, or the export file is no longer available',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'not_found', message: 'Export job not found for identifier: job1' },
                    ],
                  },
                },
                'Export file not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'not_found', message: 'Object not found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_identifier: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'intercom-version': Type.Optional(IntercomVersionSchema),
          accept: Type.Literal('application/octet-stream', {
            examples: ['application/octet-stream'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/download/content/data/:job_identifier',
    describeRoute({
      summary: 'Download content data export',
      tags: ['Data Export'],
      operationId: 'downloadDataExport',
      description:
        'When a job has a status of complete, and thus a filled download_url, you can download your data by hitting that provided URL, formatted like so: https://api.intercom.io/download/content/data/xyz1234.\n\nYour exported message data is returned as a ZIP archive containing one CSV file per data group. The response is sent with the header `Content-Encoding: zip`.\n\n> 📘 Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_content_data` OAuth scope.\n',
      responses: {
        '200': { description: 'successful' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '9a3c6d08-f714-4b25-8e60-37bc1f9a2e58',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '4812fa6b-7d05-49c3-96e1-5a0b3c7d84f2',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Export job not found or not complete',
          content: {
            'application/json': {
              examples: {
                'Job not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd709e38a-1c64-4257-bf90-6e23a85c107b',
                    errors: [
                      {
                        code: 'not_found',
                        message: 'Export job not found for identifier: xyz1234',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              examples: {
                'Download failed': {
                  value: {
                    type: 'error.list',
                    request_id: '5b96c021-83e7-4d4a-a715-0f26e3b8d94c',
                    errors: [
                      {
                        code: 'server_error',
                        message:
                          'Request failed due to an internal error. Please reach out to support with the job_identifier of this job',
                      },
                    ],
                  },
                },
                'Export disabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'e13a7c59-204b-468f-82d6-71c5b09e3a47',
                    errors: [
                      {
                        code: 'server_error',
                        message: 'Content data export is currently disabled',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job_identifier: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
