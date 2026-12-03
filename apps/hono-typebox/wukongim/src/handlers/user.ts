import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  UpdateTokenRequestSchema,
  DeviceQuitRequestSchema,
  SystemUidsRequestSchema,
  UpdatePluginNoRequestSchema,
} from '../components'

export const userHandler = new Hono()
  .post('/user/token', tbValidator('json', UpdateTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/device_quit', tbValidator('json', DeviceQuitRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/onlinestatus',
    tbValidator('json', Type.Array(Type.String(), { examples: [['user1', 'user2', 'user3']] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/systemuids', (c) => { throw new Error('Not implemented') })
  .post('/user/systemuids_add', tbValidator('json', SystemUidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/systemuids_remove', tbValidator('json', SystemUidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/systemuids_add_to_cache', tbValidator('json', SystemUidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/systemuids_remove_from_cache',
    tbValidator('json', SystemUidsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/update_plugin_no', tbValidator('json', UpdatePluginNoRequestSchema), (c) => { throw new Error('Not implemented') })
