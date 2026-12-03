import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesRemoteAddHandler = new Hono().post(
  '/files.remote.add',
  sValidator(
    'form',
    z.object({
      external_id: z
        .string()
        .meta({ description: 'Creator defined GUID for the file.' })
        .exactOptional(),
      external_url: z.string().meta({ description: 'URL of the remote file.' }).exactOptional(),
      filetype: z.string().meta({ description: 'type of file' }).exactOptional(),
      indexable_file_contents: z
        .string()
        .meta({
          description:
            'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
        })
        .exactOptional(),
      preview_image: z
        .string()
        .meta({ description: 'Preview of the document via `multipart/form-data`.' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the file being shared.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
