import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(DocumentSchema)) },
            'text/json': { schema: resolver(z.array(DocumentSchema)) },
            'text/plain': { schema: resolver(z.array(DocumentSchema)) },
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
      z.object({
        file: z.file().meta({ description: 'The file to upload.  Must be of type .pptx, ppt' }),
        storyId: z.uuid().meta({ description: 'The story_id of the document being uploaded.' }),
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
            'application/json': { schema: resolver(z.array(ChildObjectsSchema)) },
            'text/json': { schema: resolver(z.array(ChildObjectsSchema)) },
            'text/plain': { schema: resolver(z.array(ChildObjectsSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
      summary: 'DocumentsController: Get Dependent Objects Tree',
      tags: ['Documents'],
    }),
    validator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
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
    validator('param', z.object({ id: z.uuid().meta({ description: 'the Source document Id' }) })),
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
          content: { 'application/json': { schema: resolver(z.array(DocumentTypeSchema)) } },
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
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    validator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/Download/:id',
    describeRoute({
      description: 'Download the into a bytestream for client-side processing.',
      operationId: 'documents_download_get_id_orginal',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: 'Returns an updated version of the OpenOffice Xml file',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Documents: Download',
      tags: ['Documents'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ orginal: z.stringbool().default(false).exactOptional() })),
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
    validator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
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
    validator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
