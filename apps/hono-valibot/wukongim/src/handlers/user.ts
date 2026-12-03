import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  UpdateTokenRequestSchema,
  DeviceQuitRequestSchema,
  SystemUidsRequestSchema,
  UpdatePluginNoRequestSchema,
} from '../components'

export const userHandler = new Hono()
  .post('/user/token', sValidator('json', UpdateTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/device_quit', sValidator('json', DeviceQuitRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/onlinestatus',
    sValidator(
      'json',
      v.pipe(v.array(v.string()), v.metadata({ examples: [['user1', 'user2', 'user3']] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/systemuids', (c) => { throw new Error('Not implemented') })
  .post('/user/systemuids_add', sValidator('json', SystemUidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/systemuids_remove', sValidator('json', SystemUidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/systemuids_add_to_cache', sValidator('json', SystemUidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/systemuids_remove_from_cache',
    sValidator('json', SystemUidsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/update_plugin_no', sValidator('json', UpdatePluginNoRequestSchema), (c) => { throw new Error('Not implemented') })
