import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FileTypeSchema } from '../components'

export const lawFileHandler = new Hono().get(
  '/law_file/:file_type/:law_id_or_num_or_revision_id',
  tbValidator(
    'param',
    Type.Object({ law_id_or_num_or_revision_id: Type.String(), file_type: FileTypeSchema }),
  ),
  tbValidator('query', Type.Object({ asof: Type.Optional(Type.String({ format: 'date' })) })),
  (c) => { throw new Error('Not implemented') },
)
