import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateAFileParametersSchema, ErrorSchema, FileSchema, FileListSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    describeRoute({
      operationId: 'list_files',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileListSchema) } },
          description: 'File List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Files',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'purpose.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'check_image_front',
                'check_image_back',
                'form_1099_int',
                'form_ss_4',
                'identity_document',
                'increase_statement',
                'other',
                'trust_formation_document',
                'digital_wallet_artwork',
                'digital_wallet_app_icon',
                'entity_supplemental_document',
              ]),
            ),
          )
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    describeRoute({
      description:
        "To upload a file to Increase, you'll need to send a request of Content-Type `multipart/form-data`. The request should contain the file you would like to upload, as well as the parameters for creating a file.",
      operationId: 'create_a_file',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'File',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a File',
    }),
    validator('form', CreateAFileParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id',
    describeRoute({
      operationId: 'retrieve_a_file',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'File',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a File',
    }),
    validator(
      'param',
      z.object({ file_id: z.string().meta({ description: 'The identifier of the File.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
