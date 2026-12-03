import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, FileSchema } from '../components'

export const getFileHandler = new Hono().post(
  '/getFile',
  describeRoute({
    description:
      'Use this method to get basic info about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a [File](https://core.telegram.org/bots/api/#file) object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile) again.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getfile' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ ok: z.boolean().default(true), result: FileSchema })),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    z.object({ file_id: z.string().meta({ description: 'File identifier to get info about' }) }),
  ),
  validator(
    'form',
    z.object({ file_id: z.string().meta({ description: 'File identifier to get info about' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
