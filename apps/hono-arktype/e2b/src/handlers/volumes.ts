import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NewVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get('/volumes', (c) => { throw new Error('Not implemented') })
  .post('/volumes', sValidator('json', NewVolumeSchema), (c) => { throw new Error('Not implemented') })
  .get('/volumes/:volumeID', sValidator('param', type({ volumeID: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/volumes/:volumeID', sValidator('param', type({ volumeID: 'string' })), (c) => { throw new Error('Not implemented') })
