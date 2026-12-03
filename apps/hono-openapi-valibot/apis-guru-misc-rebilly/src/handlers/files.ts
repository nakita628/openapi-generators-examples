import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  FileSchema,
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  FoundResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    describeRoute({
      description: 'Retrieve a list of files.\n',
      operationId: 'GetFileCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(FileSchema)) } },
          description: 'A list of Files was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of files',
      tags: ['Files'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          q: v.string(),
          expand: v.string(),
          fields: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    describeRoute({
      description:
        'Additionally, a file can be sent with:.\n - multipart/form-data POST request: in this case all property names are the same as the JSON ones (`file` is an uploaded file)\n - file body request: the file body is sent as the request body, with the appropriate `Content-Type`. No additional\n properties can be set along the request data\n\nThe following file types only are allowed:\n - jpg\n - png\n - gif\n - pdf\n - mp3\n\n\nIf using a Publishable Api Key, only private files can be created. The files can later on be modified or used using\n a secret API key.\n',
      operationId: 'PostFile',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'File was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
      summary: 'Create a file',
      tags: ['Files'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', v.union([FileCreateFromInlineSchema, FileCreateFromUrlSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id',
    describeRoute({
      description: 'Retrieve a File with specified identifier string.\n',
      operationId: 'GetFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'File was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a File Record',
      tags: ['Files'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:id',
    describeRoute({
      description:
        'Update the File with predefined ID. Note that file can be uploaded with POST. only.\n',
      operationId: 'PutFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'File was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Update the File with predefined ID',
      tags: ['Files'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', FileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:id',
    describeRoute({
      description: 'Delete the File with predefined identifier string.\n',
      operationId: 'DeleteFile',
      responses: {
        '204': {
          description: 'File was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a File',
      tags: ['Files'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id/download',
    describeRoute({
      description: 'Download a file.\n',
      operationId: 'GetFileDownload',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.string(), v.metadata({ readOnly: true }))),
            },
          },
          description: 'The file was retrieved successfully.',
          headers: {
            'Content-Length': {
              description: 'The number of bytes in the file.',
              schema: { type: 'integer' },
            },
            'Content-Type': {
              description: 'The MIME type of the file.',
              schema: { type: 'string' },
            },
          },
        },
        '302': FoundResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Download a file',
      tags: ['Files'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          imageSize: v.pipe(
            v.pipe(v.string(), v.regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)),
            v.metadata({ examples: ['700x700'] }),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id/download:extension',
    describeRoute({
      description: 'Download image in specific format. Images are converted server-side.\n',
      operationId: 'GetFileDownloadExtension',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.string(), v.metadata({ readOnly: true }))),
            },
          },
          description: 'The file was retrieved successfully.',
          headers: {
            'Content-Length': {
              description: 'The number of bytes in the file.',
              schema: { type: 'integer' },
            },
            'Content-Type': {
              description: 'The MIME type of the file.',
              schema: { type: 'string' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Download image in specific format',
      tags: ['Files'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        extension: v.picklist(['.png', '.jpg', '.gif']),
      }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
