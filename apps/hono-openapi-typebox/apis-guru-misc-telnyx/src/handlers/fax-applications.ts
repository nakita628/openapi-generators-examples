import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateFaxApplicationRequestSchema,
  UpdateFaxApplicationRequestSchema,
  FaxApplicationResponseResponse,
  GetAllFaxApplicationsResponseResponse,
} from '../components'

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

export const faxApplicationsHandler = new Hono()
  .get(
    '/fax_applications',
    describeRoute({
      description:
        "This endpoint returns a list of your Fax Applications inside the 'data' attribute of the response. You can adjust which applications are listed by using filters. Fax Applications are used to configure how you send and receive faxes using the Programmable Fax API with Telnyx.",
      operationId: 'listFaxApplications',
      responses: {
        '200': GetAllFaxApplicationsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all Fax Applications',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[application_name][contains]': Type.Optional(Type.String({ default: 'null' })),
          'filter[outbound_voice_profile_id]': Type.Optional(
            Type.String({ examples: ['1293384261075731499'] }),
          ),
          sort: Type.Optional(
            Type.Union(
              [Type.Literal('created_at'), Type.Literal('connection_name'), Type.Literal('active')],
              { examples: ['connection_name'], default: 'created_at' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax_applications',
    describeRoute({
      description:
        'Creates a new Fax Application based on the parameters sent in the request. The application name and webhook URL are required. Once created, you can assign phone numbers to your application using the `/phone_numbers` endpoint.',
      operationId: 'CreateFaxApplication',
      responses: { '201': FaxApplicationResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator('json', toStandardSchemaV1(CreateFaxApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_applications/:id',
    describeRoute({
      description:
        "Return the details of an existing Fax Application inside the 'data' attribute of the response.",
      operationId: 'getFaxApplication',
      responses: {
        '200': FaxApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fax_applications/:id',
    describeRoute({
      description:
        'Permanently deletes a Fax Application. Deletion may be prevented if the application is in use by phone numbers.',
      operationId: 'DeleteFaxApplication',
      responses: {
        '200': FaxApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fax_applications/:id',
    describeRoute({
      description:
        'Updates settings of an existing Fax Application based on the parameters of the request.',
      operationId: 'UpdateFaxApplication',
      responses: {
        '200': FaxApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateFaxApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
