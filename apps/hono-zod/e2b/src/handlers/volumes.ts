import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NewVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get('/volumes', (c) => { throw new Error('Not implemented') })
  .post('/volumes', sValidator('json', NewVolumeSchema), (c) => { throw new Error('Not implemented') })
  .get('/volumes/:volumeID', sValidator('param', z.object({ volumeID: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/volumes/:volumeID', sValidator('param', z.object({ volumeID: z.string() })), (c) => { throw new Error('Not implemented') })
