import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  DocumentSchema,
  DocumentCloneDTOSchema,
  DocumentTypeSchema,
  ProblemDetailsSchema,
} from '../components'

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
            'application/json': { schema: resolver(type(DocumentSchema).array()) },
            'text/json': { schema: resolver(type(DocumentSchema).array()) },
            'text/plain': { schema: resolver(type(DocumentSchema).array()) },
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
      type({
        file: type('File').describe('The file to upload.  Must be of type .pptx, ppt'),
        storyId: type('string.uuid').describe('The story_id of the document being uploaded.'),
      }),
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
            'application/json': { schema: resolver(type(ChildObjectsSchema).array()) },
            'text/json': { schema: resolver(type(ChildObjectsSchema).array()) },
            'text/plain': { schema: resolver(type(ChildObjectsSchema).array()) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
      summary: 'DocumentsController: Get Dependent Objects Tree',
      tags: ['Documents'],
    }),
    validator('param', type({ id: type('string.uuid').describe('') })),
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
            'application/json': { schema: resolver(DocumentSchema) },
            'text/json': { schema: resolver(DocumentSchema) },
            'text/plain': { schema: resolver(DocumentSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Documents: Clone an existing Ooxml Document to new Parent Story',
      tags: ['Documents'],
    }),
    validator('param', type({ id: type('string.uuid').describe('the Source document Id') })),
    validator('json', DocumentCloneDTOSchema),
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
          content: { 'application/json': { schema: resolver(type(DocumentTypeSchema).array()) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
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
          content: { 'application/json': { schema: resolver(DocumentTypeSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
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
      type({
        type_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
          content: { 'application/json': { schema: resolver(DocumentTypeSchema) } },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DocumentType: Get by Id',
      tags: ['Documents/DocumentType'],
    }),
    validator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/Download/:id',
    describeRoute({
      description: 'Download the into a bytestream for client-side processing.',
      operationId: 'documents_download_get_id_orginal',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: 'Returns an updated version of the OpenOffice Xml file',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Documents: Download',
      tags: ['Documents'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'orginal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
            'application/json': { schema: resolver(DocumentSchema) },
            'text/json': { schema: resolver(DocumentSchema) },
            'text/plain': { schema: resolver(DocumentSchema) },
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
    validator('param', type({ id: type('string.uuid').describe('') })),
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
    validator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
