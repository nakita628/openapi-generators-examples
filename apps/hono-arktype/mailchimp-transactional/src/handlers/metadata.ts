import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataUpdateRequestSchema,
} from '../components'

export const metadataHandler = new Hono()
  .post('/metadata/list', sValidator('json', MetadataListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/metadata/add', sValidator('json', MetadataAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/metadata/update', sValidator('json', MetadataUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/metadata/delete', sValidator('json', MetadataDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
