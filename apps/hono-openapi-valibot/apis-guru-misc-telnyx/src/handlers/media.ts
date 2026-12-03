import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UpdateMediaRequestSchema,
  UploadMediaRequestSchema,
  GenericErrorResponseResponse,
  ListMediaResponseResponse,
  MediaDownloadResponseResponse,
  MediaResponseResponse,
} from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    describeRoute({
      description: 'Returns a list of stored media files.',
      operationId: 'listMedia',
      responses: { '200': ListMediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List uploaded media',
      tags: ['Media Storage API'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media',
    describeRoute({
      description: 'Upload media file to Telnyx so it can be used with other Telnyx services',
      operationId: 'createMedia',
      responses: { '201': MediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Upload media',
      tags: ['Media Storage API'],
    }),
    validator('json', UploadMediaRequestSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          media: v.pipe(
            v.file(),
            v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
          ),
          media_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of a file.'),
              v.metadata({ examples: ['my_file'] }),
            ),
          ),
          ttl_secs: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
              ),
              v.metadata({ examples: [86400] }),
            ),
          ),
        }),
        v.metadata({
          examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name',
    describeRoute({
      description: 'Returns the information about a stored media file.',
      operationId: 'getMedia',
      responses: { '200': MediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', v.object({ media_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/media/:media_name',
    describeRoute({
      description: 'Updates a stored media file.',
      operationId: 'updateMedia',
      responses: { '200': MediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', v.object({ media_name: v.string() })),
    validator('json', UpdateMediaRequestSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            media: v.pipe(
              v.file(),
              v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
            ),
            ttl_secs: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
              ),
              v.metadata({ examples: [86400] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ media: 'string($binary)', ttl_secs: 86400 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:media_name',
    describeRoute({
      description: 'Deletes a stored media file.',
      operationId: 'deleteMedia',
      responses: {
        '204': { description: 'The media was deleted successfully.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Deletes stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', v.object({ media_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name/download',
    describeRoute({
      description: 'Downloads a stored media file.',
      operationId: 'downloadMedia',
      responses: { '200': MediaDownloadResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Download stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', v.object({ media_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
