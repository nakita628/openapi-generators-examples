import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  UpdateTokenRequestSchema,
  DeviceQuitRequestSchema,
  SystemUidsRequestSchema,
  UpdatePluginNoRequestSchema,
} from '../components'

export const userHandler = new Hono()
  .post(
    '/user/token',
    sValidator('json', Schema.toStandardSchemaV1(UpdateTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/device_quit',
    sValidator('json', Schema.toStandardSchemaV1(DeviceQuitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/onlinestatus',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['user1', 'user2', 'user3']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/systemuids', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/systemuids_add',
    sValidator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_remove',
    sValidator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_add_to_cache',
    sValidator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_remove_from_cache',
    sValidator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/update_plugin_no',
    sValidator('json', Schema.toStandardSchemaV1(UpdatePluginNoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
