import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChildObjectsSchema,
  DocumentSchema,
  DocumentCloneDTOSchema,
  DocumentTypeSchema,
  ProblemDetailsSchema,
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

export const documentsHandler = new Hono()
  .post(
    '/Documents',
    describeRoute({
      description:
        'Upload an OpenOfficeXml document (e.g., .xlsx, .pptx) for processing by the API.',
      operationId: 'documents_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(DocumentSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(DocumentSchema))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Documents: Upload',
      tags: ['Documents'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file: Type.String({ description: 'The file to upload.  Must be of type .pptx, ppt' }),
          storyId: Type.String({
            format: 'uuid',
            description: 'The story_id of the document being uploaded.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/ChildObjects/:id',
    describeRoute({
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this DocumentsController and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'documents_childobjects_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChildObjectsSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ChildObjectsSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ChildObjectsSchema))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
      summary: 'DocumentsController: Get Dependent Objects Tree',
      tags: ['Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Documents/Clone/:id',
    describeRoute({
      description: 'Clone A Document that has already been uploaded to a new Story',
      operationId: 'documents_clone_post_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Documents: Clone an existing Ooxml Document to new Parent Story',
      tags: ['Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'the Source document Id' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DocumentCloneDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/DocumentType',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the DocumentType type. Use the Id from oneof the returned elements on to make changes to elements in the Documents object space.',
      operationId: 'documents_documenttype_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentTypeSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DocumentType: List All Possible Types',
      tags: ['Documents/DocumentType'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/DocumentType/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'documents_documenttype_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentTypeSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DocumentType: Get By Type Id',
      tags: ['Documents/DocumentType'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          type_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/DocumentType/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a DocumentType object by its primary key (id)',
      operationId: 'documents_documenttype_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentTypeSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DocumentType: Get by Id',
      tags: ['Documents/DocumentType'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/Download/:id',
    describeRoute({
      description: 'Download the into a bytestream for client-side processing.',
      operationId: 'documents_download_get_id_orginal',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Returns an updated version of the OpenOffice Xml file',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Documents: Download',
      tags: ['Documents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orginal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Documents object by its primary key (id)',
      operationId: 'documents_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
      },
      summary: 'Documents: Get by Id',
      tags: ['Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Documents/:id',
    describeRoute({
      description:
        'Permantly delete a document from the Ooxml Automation API. Note that is does not make changes to the related Presalytics APIs.\r\nPlease use the delete endpoint in the story API to ensure that stories are not left with orphaned references to the Ooxml Automation API.',
      operationId: 'documents_delete_id',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Documents: Delete by Id',
      tags: ['Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
