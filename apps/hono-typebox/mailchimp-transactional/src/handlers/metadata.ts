import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataUpdateRequestSchema,
} from '../components'

export const metadataHandler = new Hono()
  .post('/metadata/list', tbValidator('json', MetadataListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/metadata/add', tbValidator('json', MetadataAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/metadata/update', tbValidator('json', MetadataUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/metadata/delete', tbValidator('json', MetadataDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
