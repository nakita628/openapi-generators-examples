import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateTexmlApplicationRequestSchema,
  UpdateTexmlApplicationRequestSchema,
  GetAllTexmlApplicationsResponseResponse,
  TexmlApplicationResponseResponse,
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

export const texmlApplicationsHandler = new Hono()
  .get(
    '/texml_applications',
    describeRoute({
      description: 'Returns a list of your TeXML Applications.',
      operationId: 'findTexmlApplications',
      responses: {
        '200': GetAllTexmlApplicationsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all TeXML Applications',
      tags: ['TeXML Applications'],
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
          'filter[friendly_name][contains]': Type.Optional(Type.String({ default: 'null' })),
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
    '/texml_applications',
    describeRoute({
      description: 'Creates a TeXML Application.',
      operationId: 'CreateTexmlApplication',
      responses: { '201': TexmlApplicationResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator('json', toStandardSchemaV1(CreateTexmlApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/texml_applications/:id',
    describeRoute({
      description: 'Retrieves the details of an existing TeXML Application.',
      operationId: 'getTexmlApplication',
      responses: {
        '200': TexmlApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/texml_applications/:id',
    describeRoute({
      description: 'Deletes a TeXML Application.',
      operationId: 'DeleteTexmlApplication',
      responses: {
        '200': TexmlApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/texml_applications/:id',
    describeRoute({
      description: 'Updates settings of an existing TeXML Application.',
      operationId: 'UpdateTexmlApplication',
      responses: {
        '200': TexmlApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateTexmlApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
