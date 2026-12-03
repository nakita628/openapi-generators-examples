import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FileTypeSchema } from '../components'

export const lawFileHandler = new Hono().get(
  '/law_file/:file_type/:law_id_or_num_or_revision_id',
  sValidator(
    'param',
    z.object({ law_id_or_num_or_revision_id: z.string(), file_type: FileTypeSchema }),
  ),
  sValidator('query', z.object({ asof: z.iso.date().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
